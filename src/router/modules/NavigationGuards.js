import { ElMessage } from "element-plus"

import Login from "@/views/NavigationGuards/Login.vue"
import LoginSuccess from "@/views/NavigationGuards/LoginSuccess.vue"

import OrderList from "@/views/NavigationGuards/OrderList.vue"
import OrderDetails from "@/views/NavigationGuards/OrderDetails.vue"
import OrderEdit from "@/views/NavigationGuards/OrderEdit.vue"
import OrderDelete from "@/views/NavigationGuards/OrderDelete.vue"

import ParentOAPI from '@/views/CAPINavGuards/ParentOAPI.vue'

export default [
  {
    path: "/login",
    name: "Login",
    component: Login,
    // 路由独享的守卫
    // beforeEnter 守卫 只在进入路由时触发，不会在 params、query 或 hash 改变时触发。
    // 例如，从 /users/2 进入到 /users/3 或者从 /users/2#info 进入到 /users/2#projects。
    // 它们只有在 从一个不同的 路由导航时，才会被触发。
    beforeEnter: (to, from, next) => {
      ElMessage({
        showClose: true,
        message: "beforeEnter: Go to Login.",
        type: "success",
      })
      next()
    },
  },
  {
    path: "/loginSuccess",
    name: "LoginSuccess",
    component: LoginSuccess,
    meta: {
      requiresAuth: true,
    },
  },
  {
    path: "/orderList",
    name: "OrderList",
    component: OrderList,
    meta: {
      requiresAuth: true, // 会生效于子路由
    },
    beforeEnter: (to, from, next) => {
      ElMessage({
        showClose: true,
        message: "beforeEnter: Go to OrderList.",
        type: "success",
      })
      next()
    },
    children: [
      {
        path: "orderDetails/:orderId",
        name: "OrderDetails",
        props: true,
        component: OrderDetails,
        meta: {
          requiresAuth: true, // 父路由设置了 requiresAuth: true，所以这里实际可以不设置
        },
        beforeEnter: (to, from, next) => {
          ElMessage({
            showClose: true,
            message: "beforeEnter: Go to OrderDetails.",
            type: "success",
          })
          next()
        },
      },
      {
        path: "orderEdit/:orderId",
        name: "OrderEdit",
        props: true,
        component: OrderEdit,
        meta: {
          requiresAuth: true, // 父路由设置了 requiresAuth: true，所以这里实际可以不设置
        },
        beforeEnter: (to, from, next) => {
          ElMessage({
            showClose: true,
            message: "beforeEnter: Go to OrderEdit.",
            type: "success",
          })
          next()
        },
      },
      {
        path: "orderDelete/:orderId",
        name: "OrderDelete",
        props: true,
        component: OrderDelete,
        meta: {
          requiresAuth: true, // 父路由设置了 requiresAuth: true，所以这里实际可以不设置
        },
        beforeEnter: (to, from, next) => {
          ElMessage({
            showClose: true,
            message: "beforeEnter: Go to OrderDelete.",
            type: "success",
          })
          next()
        },
      },
    ],
  },
  {
    path: "/parentOAPI",
    name: "ParentOAPI",
    component: ParentOAPI,
  },
]
