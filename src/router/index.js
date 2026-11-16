import { createRouter, createWebHistory } from "vue-router"
import { useUserStore } from "@/stores/user.js"
// 路由列表
import NotFound404Route from "@/router/modules/NotFound404.js"
import VueCaseRoutes from "@/router/modules/VueCase.js"
import DynamicRouterRoutes from "@/router/modules/DynamicRouter.js"
import NamedViewRoutes from "@/router/modules/NamedView.js"
import RouterRedirectRoutes from "@/router/modules/RouterRedirect.js"
import RouterAliasRoutes from "@/router/modules/RouterAlias.js"
import RouterPropsRoutes from "@/router/modules/RouterProps.js"
import NavigationGuards from "@/router/modules/NavigationGuards.js"

const router = createRouter({
  linkActiveClass: "active-class",
  linkExactActiveClass: "exact-active-class",
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [NotFound404Route, ...VueCaseRoutes, ...DynamicRouterRoutes, ...NamedViewRoutes, ...RouterRedirectRoutes, ...RouterAliasRoutes, ...RouterPropsRoutes, ...NavigationGuards],
  strict: true, // 默认情况下，所有路由是不区分大小写的，并且能匹配带有或不带有尾部斜线的路由。例如，路由 /users 将匹配 /users、/users/、甚至 /Users/。这种行为可以通过 strict 和 sensitive 选项来修改，它们既可以应用在整个全局路由上，又可以应用于当前路由上。
  sensitive: true, // 大小写敏感
})

router.beforeEach((to, from, next) => {
  debugger
  const userStore = useUserStore()
  if (to.meta.requireAuth && !userStore.isLoggedIn) {
    console.info("not logged in.")
    next({ path: "/login", query: { redirect: to.fullPath } })
    return
  }
  next()
})

export default router
