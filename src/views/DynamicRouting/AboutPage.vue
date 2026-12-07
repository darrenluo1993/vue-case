<template>
  <div class="panel">
    <h2>About</h2>
    <p>这是运行时通过 <code>router.addRoute()</code> 注册的静态路由 <code>/dynamicRouting/about</code>。</p>
    <p>能看到这个组件，说明当前位置已经重新匹配到了新路由。</p>
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px solid #67c23a;
  border-radius: 8px;
  background-color: #f0f9eb;
}
</style>
