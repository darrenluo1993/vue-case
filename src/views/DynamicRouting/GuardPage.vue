<template>
  <div class="panel">
    <h2>Guard Page</h2>
    <p>这条路由是在 <code>router.beforeEach</code> 里 <code>addRoute</code> 的。</p>
    <p>守卫返回了 <code>to.fullPath</code> 来触发重定向，这里不能再调用 <code>router.replace()</code>。</p>
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px solid #909399;
  border-radius: 8px;
  background-color: #f4f4f5;
}
</style>
