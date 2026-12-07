<script setup>
import { computed, onActivated, onMounted, ref } from "vue"
import { RouterLink, RouterView, useRoute, useRouter } from "vue-router"
import { ElMessage } from "element-plus"
import AboutPage from "@/views/DynamicRouting/AboutPage.vue"
import OtherPage from "@/views/DynamicRouting/OtherPage.vue"
import GuardPage from "@/views/DynamicRouting/GuardPage.vue"
import CallbackPage from "@/views/DynamicRouting/CallbackPage.vue"
import AdminLayout from "@/views/DynamicRouting/AdminLayout.vue"
import AdminSettings from "@/views/DynamicRouting/AdminSettings.vue"
import { labState, pushLog } from "@/views/DynamicRouting/labState.js"

const route = useRoute()
const router = useRouter()

const routeRows = ref([])

const watchedNames = ["DynArticle", "DynAbout", "DynNamed", "DynFromGuard", "DynAdmin", "DynAdminSettings"]

const hasRouteRows = computed(() => {
  routeRows.value
  return watchedNames.map((name) => ({
    name,
    exists: router.hasRoute(name),
  }))
})

const symbolExists = computed(() => {
  routeRows.value
  return labState.symbolName ? router.hasRoute(labState.symbolName) : false
})

const matchedNames = computed(() => route.matched.map((record) => record.name || "(无名称)").join(" → "))

function refresh() {
  routeRows.value = router
    .getRoutes()
    .filter((record) => record.path === "/dynamicRouting" || record.path.startsWith("/dynamicRouting/"))
    .map((record) => ({
      name: record.name ? String(record.name) : "(无名称)",
      path: record.path,
      aliasOf: record.aliasOf ? record.aliasOf.path : "",
    }))
}

function installGuard() {
  if (labState.guardInstalled) {
    return
  }
  labState.guardInstalled = true
  router.beforeEach((to) => {
    if (!labState.guardEnabled) {
      return
    }
    if (to.path === "/dynamicRouting/from-guard" && !router.hasRoute("DynFromGuard")) {
      router.addRoute("DynamicRouting", {
        path: "from-guard",
        name: "DynFromGuard",
        component: GuardPage,
      })
      pushLog("导航守卫里 addRoute(DynFromGuard)，并返回 to.fullPath 触发重定向。")
      return to.fullPath
    }
  })
}

function addAboutOnly() {
  router.addRoute("DynamicRouting", {
    path: "about",
    name: "DynAbout",
    component: AboutPage,
  })
  pushLog("已 addRoute({ path: 'about', name: 'DynAbout' })。没有调用 replace，当前组件不会切换。")
  refresh()
  ElMessage.info("路由已注册。若当前就在 /dynamicRouting/about，页面仍显示 Article。")
}

async function replaceCurrent() {
  await router.replace(router.currentRoute.value.fullPath)
  pushLog("已 router.replace(currentRoute.fullPath)，用当前位置重新匹配。")
  refresh()
}

async function enterByGuard() {
  labState.guardEnabled = true
  installGuard()
  pushLog("已打开导航守卫。访问 /dynamicRouting/from-guard 时才会补注册路由。")
  if (route.path === "/dynamicRouting/from-guard") {
    await router.push("/dynamicRouting")
  }
  await router.push("/dynamicRouting/from-guard")
}

function replaceBySameName() {
  router.addRoute("DynamicRouting", {
    path: "about",
    name: "DynNamed",
    component: AboutPage,
  })
  router.addRoute("DynamicRouting", {
    path: "other",
    name: "DynNamed",
    component: OtherPage,
  })
  pushLog("两次 addRoute 使用了同一个 name: DynNamed。第二条会删掉第一条，只留下 /other。")
  refresh()
  ElMessage.success("同名路由已覆盖，DynNamed 现在指向 /dynamicRouting/other。")
}

function addByCallback() {
  const removeRoute = router.addRoute("DynamicRouting", {
    path: "callback-page",
    component: CallbackPage,
    meta: {
      title: "Callback Page",
      note: "这条路由没有 name。保留 addRoute 返回的函数，调用它即可删除。",
    },
  })
  labState.removers.push(removeRoute)
  pushLog("addRoute 返回了删除函数。无名称路由适合用这个函数删除。")
  refresh()
}

function removeByCallback() {
  const removeRoute = labState.removers.pop()
  if (!removeRoute) {
    ElMessage.warning("还没有通过回调注册的路由。")
    return
  }
  removeRoute()
  pushLog("调用了 addRoute 返回的删除函数。")
  refresh()
  if (route.path === "/dynamicRouting/callback-page") {
    router.replace("/dynamicRouting")
  }
}

function removeNamedRoute() {
  if (!router.hasRoute("DynAbout")) {
    ElMessage.warning("当前没有名为 DynAbout 的路由。")
    return
  }
  router.removeRoute("DynAbout")
  pushLog("router.removeRoute('DynAbout')。别名和子路由会随这条记录一起删除。")
  refresh()
  if (route.path === "/dynamicRouting/about") {
    router.replace(route.fullPath)
  }
}

function addSymbolRoute() {
  if (labState.symbolName && router.hasRoute(labState.symbolName)) {
    ElMessage.info("Symbol 路由还在，先删除再添加。")
    return
  }
  const name = Symbol("dyn-symbol")
  labState.symbolName = name
  router.addRoute("DynamicRouting", {
    path: "symbol-page",
    name,
    component: CallbackPage,
    meta: {
      title: "Symbol Route",
      note: "name 使用了 Symbol，这样按名字删除时不会和字符串名字冲突。",
    },
  })
  pushLog("已用 Symbol 作为 name 注册 /dynamicRouting/symbol-page。")
  refresh()
}

function removeSymbolRoute() {
  if (!labState.symbolName || !router.hasRoute(labState.symbolName)) {
    ElMessage.warning("当前没有 Symbol 路由。")
    return
  }
  router.removeRoute(labState.symbolName)
  pushLog("router.removeRoute(symbolName)。")
  labState.symbolName = null
  refresh()
  if (route.path === "/dynamicRouting/symbol-page") {
    router.replace("/dynamicRouting")
  }
}

async function addNestedRoutes() {
  if (!router.hasRoute("DynAdmin")) {
    router.addRoute("DynamicRouting", {
      path: "admin",
      name: "DynAdmin",
      alias: "admin-alias",
      component: AdminLayout,
    })
  }
  if (!router.hasRoute("DynAdminSettings")) {
    router.addRoute("DynAdmin", {
      path: "settings",
      name: "DynAdminSettings",
      component: AdminSettings,
    })
  }
  pushLog("先 addRoute 父路由 DynAdmin（带 alias），再 addRoute('DynAdmin', settings)。")
  await router.push("/dynamicRouting/admin/settings")
}

function removeNestedRoutes() {
  if (!router.hasRoute("DynAdmin")) {
    ElMessage.warning("当前没有 DynAdmin。")
    return
  }
  router.removeRoute("DynAdmin")
  pushLog("removeRoute('DynAdmin') 后，子路由 DynAdminSettings 和别名 /admin-alias 一并删除。")
  refresh()
  if (route.path.startsWith("/dynamicRouting/admin")) {
    router.replace("/dynamicRouting")
  }
}

function resetRoutes() {
  labState.removers.forEach((removeRoute) => removeRoute())
  labState.removers = []
  if (labState.symbolName) {
    router.removeRoute(labState.symbolName)
    labState.symbolName = null
  }
  ;["DynAbout", "DynNamed", "DynAdmin", "DynAdminSettings", "DynFromGuard"].forEach((name) => {
    if (router.hasRoute(name)) {
      router.removeRoute(name)
    }
  })
  labState.guardEnabled = false
  pushLog("已清除本案例运行时添加的路由。参数路由 DynArticle 仍在。")
  refresh()
  if (route.name !== "DynIntro" && route.name !== "DynArticle") {
    router.replace("/dynamicRouting")
  } else if (route.name === "DynArticle") {
    router.replace(route.fullPath)
  }
}

onMounted(() => {
  installGuard()
  refresh()
})

onActivated(refresh)
</script>

<template>
  <div class="container">
    <h1>动态路由</h1>
    <p class="lead">运行中用 <code>addRoute</code> / <code>removeRoute</code> 增删路由。新路由只是被注册；若它和当前位置匹配，需要手动重新导航才会显示。</p>

    <section>
      <h2>添加路由</h2>
      <p>先打开参数路由 <code>/dynamicRouting/about</code>，页面是 Article。再注册同位置的静态路由，不 <code>replace</code> 时组件不变。</p>
      <div class="actions">
        <RouterLink to="/dynamicRouting/about">打开 /dynamicRouting/about</RouterLink>
        <el-button @click="addAboutOnly">只 addRoute About</el-button>
        <el-button type="primary" @click="replaceCurrent">replace 当前位置</el-button>
      </div>
    </section>

    <section>
      <h2>在导航守卫中添加路由</h2>
      <p>守卫内部不要调用 <code>router.replace()</code>，返回 <code>to.fullPath</code> 即可重定向。<code>hasRoute</code> 为 true 后不再添加，避免无限重定向。</p>
      <div class="actions">
        <el-button type="primary" @click="enterByGuard">经过守卫进入 /from-guard</el-button>
      </div>
    </section>

    <section>
      <h2>删除路由</h2>
      <p>同名 <code>addRoute</code> 会先删后加；无名称路由调用 <code>addRoute</code> 的返回函数；有名称路由用 <code>removeRoute(name)</code>。名字容易冲突时可以用 <code>Symbol</code>。</p>
      <div class="actions">
        <el-button @click="replaceBySameName">同名覆盖 DynNamed</el-button>
        <RouterLink to="/dynamicRouting/other">打开 /other</RouterLink>
        <el-button @click="addByCallback">addRoute 并保留删除函数</el-button>
        <RouterLink to="/dynamicRouting/callback-page">打开 /callback-page</RouterLink>
        <el-button @click="removeByCallback">调用删除函数</el-button>
        <el-button @click="removeNamedRoute">removeRoute('DynAbout')</el-button>
        <el-button @click="addSymbolRoute">用 Symbol 作 name</el-button>
        <RouterLink to="/dynamicRouting/symbol-page">打开 /symbol-page</RouterLink>
        <el-button @click="removeSymbolRoute">removeRoute(Symbol)</el-button>
      </div>
    </section>

    <section>
      <h2>添加嵌套路由</h2>
      <p><code>router.addRoute('DynAdmin', { path: 'settings' })</code> 等价于把 settings 写进 DynAdmin 的 <code>children</code>。删除父路由时，子路由和别名一起删除。</p>
      <div class="actions">
        <el-button type="primary" @click="addNestedRoutes">添加 admin / settings</el-button>
        <RouterLink to="/dynamicRouting/admin-alias/settings">打开别名 /admin-alias/settings</RouterLink>
        <el-button @click="removeNestedRoutes">removeRoute('DynAdmin')</el-button>
      </div>
    </section>

    <section>
      <h2>查看现有路由</h2>
      <p>
        当前匹配：<code>{{ matchedNames }}</code> ，path：<code>{{ route.path }}</code>
      </p>
      <div class="actions">
        <el-button @click="refresh">刷新 getRoutes()</el-button>
        <el-button @click="resetRoutes">清除运行时添加的路由</el-button>
      </div>
      <h3>hasRoute()</h3>
      <ul class="checks">
        <li v-for="item in hasRouteRows" :key="item.name">
          <code>{{ item.name }}</code>：{{ item.exists ? "存在" : "不存在" }}
        </li>
        <li><code>Symbol</code>：{{ symbolExists ? "存在" : "不存在" }}</li>
      </ul>
      <h3>getRoutes()</h3>
      <table>
        <thead>
          <tr>
            <th>name</th>
            <th>path</th>
            <th>aliasOf</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in routeRows" :key="row.path + row.name">
            <td>{{ row.name }}</td>
            <td>{{ row.path }}</td>
            <td>{{ row.aliasOf }}</td>
          </tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>操作记录</h2>
      <ol>
        <li v-for="(item, index) in labState.logs" :key="index">{{ item }}</li>
      </ol>
    </section>

    <section class="stage">
      <h2>当前子路由</h2>
      <RouterView />
    </section>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  padding-bottom: 2rem;
}

.lead {
  margin: 0;
}

section {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

h1,
h2,
h3,
p {
  margin: 0;
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

.actions a {
  padding: 5px 12px;
  border: 1px solid var(--el-border-color);
  border-radius: 4px;
}

.checks {
  margin: 0;
  padding-left: 1.25rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 8px;
  border: 1px solid #ddd;
  text-align: left;
}

th {
  background-color: #4caf50;
  color: white;
}

.stage {
  min-height: 8rem;
}
</style>
