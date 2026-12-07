<script setup>
import { useRoute } from "vue-router"

const route = useRoute()
</script>

<template>
  <div class="panel">
    <h2>Article</h2>
    <p>这是启动时就注册的参数路由 <code>/dynamicRouting/:articleName</code>。</p>
    <p>articleName：{{ route.params.articleName }}</p>
    <p>如果此时再 <code>addRoute</code> 一条相同位置的静态路由，当前页面不会自己换组件，需要 <code>router.replace()</code> 重新匹配。</p>
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px solid #e6a23c;
  border-radius: 8px;
  background-color: #fdf6ec;
}
</style>
