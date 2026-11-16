import Login from "@/views/NavigationGuards/Login.vue"
import LoginSuccess from "@/views/NavigationGuards/LoginSuccess.vue"

export default [
  {
    path: "/login",
    name: "Login",
    component: Login,
  },
  {
    path: "/loginSuccess",
    name: "LoginSuccess",
    component: LoginSuccess,
    meta: {
      requireAuth: true,
    },
  },
]
