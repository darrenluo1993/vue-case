<script setup>
import { ElMessage } from "element-plus"
import { onBeforeRouteLeave } from "vue-router"

defineOptions({
  name: "SubCAPI",
})

// 1.组件内守卫（旧式 Options API）：必须直接定义在路由组件（即配置在路由表里的那个组件）内部。
// 如果一个组件只是被路由组件当作子组件引入并使用，那么在这个子组件里写 beforeRouteEnter 等守卫是无效的，它不会被触发。
// 2.组合式 API 守卫（onBeforeRouteLeave / onBeforeRouteUpdate）：没有这个限制。
// 只要该组件是被 <router-view> 渲染出来的（即处于当前路由的渲染树中），无论它是路由组件本身，还是路由组件内部嵌套的任意深度的子组件，你都可以在其中调用这些组合式 API 守卫，且它们会正常工作。
// 综上所述，此守卫会被触发
onBeforeRouteLeave((to, from) => {
  ElMessage.success("SubCAPI onBeforeRouteLeave.")
  return true
})
</script>

<template>
  <span>SubCAPI: onBeforeRouteLeave会被触发.</span>
</template>

<style scoped>
span {
  color: green;
}
</style>
