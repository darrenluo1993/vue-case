import { inject } from "vue"
import { ElMessage } from "element-plus"
import { useUserStore } from "@/stores/user.js"
import { createRouter, createWebHistory } from "vue-router"
import { handleHotUpdate, routes as autoRoutes } from "vue-router/auto-routes"
// 路由列表
import NotFound404Route from "@/router/modules/NotFound404.js"
import VueCaseRoutes from "@/router/modules/VueCase.js"
import DynamicRouterRoutes from "@/router/modules/DynamicRouter.js"
import NamedViewRoutes from "@/router/modules/NamedView.js"
import RouterRedirectRoutes from "@/router/modules/RouterRedirect.js"
import RouterAliasRoutes from "@/router/modules/RouterAlias.js"
import RouterPropsRoutes from "@/router/modules/RouterProps.js"
import NavigationGuards from "@/router/modules/NavigationGuards.js"
import DataFetch from "@/router/modules/DataFetch.js"
import UseLink from "@/router/modules/UseLink.js"
import ScrollBehavior from "@/router/modules/ScrollBehavior.js"
import ExtendRouterLink from "@/router/modules/ExtendRouterLink.js"
import NavigationFailures from "@/router/modules/NavigationFailures.js"
import DynamicRouting from "@/router/modules/DynamicRouting.js"

const router = createRouter({
  linkActiveClass: "active-class",
  linkExactActiveClass: "exact-active-class",
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    ...autoRoutes,
    NotFound404Route,
    ...VueCaseRoutes,
    ...DynamicRouterRoutes,
    ...NamedViewRoutes,
    ...RouterRedirectRoutes,
    ...RouterAliasRoutes,
    ...RouterPropsRoutes,
    ...NavigationGuards,
    ...DataFetch,
    ...UseLink,
    ...ScrollBehavior,
    ...ExtendRouterLink,
    ...NavigationFailures,
    ...DynamicRouting,
  ],
  strict: true, // 默认情况下，所有路由是不区分大小写的，并且能匹配带有或不带有尾部斜线的路由。例如，路由 /users 将匹配 /users、/users/、甚至 /Users/。这种行为可以通过 strict 和 sensitive 选项来修改，它们既可以应用在整个全局路由上，又可以应用于当前路由上。
  sensitive: true, // 大小写敏感
  scrollBehavior(to, from, savedPosition) {
    // if (savedPosition) {
    //   return savedPosition
    // } else {
    //   // 始终滚动到顶部
    //   return { top: 0 }
    // }
    let toPath = to.path
    if (toPath !== "/postsList" && toPath !== "/commentsList" && toPath !== "/photosList") {
      return
    }
    ElMessage.info("scrollBehavior called.")
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          /*el: "#postsList",
          behavior: "smooth",*/
          top: 10000,
        })
      }, 1000)
    })
  },
})

router.beforeEach((to, from, next) => {
  debugger
  // 从 Vue 3.3 开始，你可以在导航守卫内使用 inject() 方法。
  // 在 app.provide() 中提供的所有内容都可以在 router.beforeEach()、router.beforeResolve()、router.afterEach() 内获取到。
  const title = inject("title")
  console.info(title)
  const userStore = useUserStore()
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    console.info("not logged in.")
    next({ path: "/login", query: { redirect: to.fullPath } })
    return
  }
  next()
})

// router.beforeResolve 是获取数据或执行任何其他操作（如果用户无法进入页面时你希望避免执行的操作）的理想位置。
router.beforeResolve((to, from, next) => {
  debugger
  // 从 Vue 3.3 开始，你可以在导航守卫内使用 inject() 方法。
  // 在 app.provide() 中提供的所有内容都可以在 router.beforeEach()、router.beforeResolve()、router.afterEach() 内获取到。
  const title = inject("title")
  console.info(title)
  if (to.path === "/login" && to.query.redirect) {
    ElMessage.warning("You are not logged in, please login to continue.")
  }
  next()
})

// router.afterEach 对于分析、更改页面标题、声明页面等辅助功能以及许多其他事情都很有用。
// 在 app.provide() 中提供的所有内容都可以在 router.beforeEach()、router.beforeResolve()、router.afterEach() 内获取到。
router.afterEach((to, from, failure) => {
  debugger
  // 从 Vue 3.3 开始，你可以在导航守卫内使用 inject() 方法。
  const title = inject("title")
  console.info(title)
  console.info("router.afterEach")
  console.info(to)
  console.info(from)
  console.info(failure)
})

// 这将在运行时更新路由而无需重新加载页面
if (import.meta.hot) {
  handleHotUpdate(router)
}

export default router
