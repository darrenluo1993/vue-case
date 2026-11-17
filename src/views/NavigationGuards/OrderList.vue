<script>
import { ElMessage, ElMessageBox } from "element-plus"

export default {
  name: "OrderList",
  beforeRouteEnter(to, from, next) {
    // 在渲染该组件的对应路由被验证前调用
    // 不能获取组件实例 `this` ！
    // 因为当守卫执行时，组件实例还没被创建！
    ElMessage.success("beforeRouteEnter: Enter the OrderList.")
    next((vm) => {
      // 通过 `vm` 访问组件实例
      ElMessage.success(`beforeRouteEnter: Callback called, component name: ${vm.$options.name}`)
    })
  },
  beforeRouteUpdate(to, from) {
    // 在当前路由改变，但是该组件被复用时调用
    // 举例来说，对于一个带有动态参数的路径 `/users/:id`，在 `/users/1` 和 `/users/2` 之间跳转的时候，
    // 由于会渲染同样的 `UserDetails` 组件，因此组件实例会被复用。而这个钩子就会在这个情况下被调用。
    // 因为在这种情况发生的时候，组件已经挂载好了，导航守卫可以访问组件实例 `this`
    ElMessage.success(`beforeRouteUpdate: Go to ${to.fullPath}.`)
  },
  async beforeRouteLeave(to, from) {
    // 在导航离开渲染该组件的对应路由时调用
    // 与 `beforeRouteUpdate` 一样，它可以访问组件实例 `this`
    let result = true
    await ElMessageBox.confirm("Do you really want to leave? You have unsaved changes!", "Warning", {
      confirmButtonText: "OK",
      cancelButtonText: "Cancel",
      type: "warning",
    })
      .then(() => {
        ElMessage.warning("Leave continue.")
      })
      .catch(() => {
        ElMessage.success("Leave canceled.")
        result = false
      })
    return result
  },
}
</script>

<template>
  <div class="container">
    <h1>Order List</h1>
    <p>This is the Order List page.</p>
    <router-link to="/orderList/orderDetails/123456">Order Details</router-link>
    <router-link to="/orderList/orderEdit/234567">Order Edit</router-link>
    <router-link to="/orderList/orderDelete/345678">Order Delete</router-link>

    <router-view />
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
