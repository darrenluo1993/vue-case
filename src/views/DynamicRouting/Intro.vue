<template>
  <div class="panel">
    <h2>实验台</h2>
    <p>左侧操作会在应用运行期间调用 <code>router.addRoute()</code> 和 <code>router.removeRoute()</code>。下面这块区域渲染当前匹配到的子路由。</p>
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px dashed var(--color-border);
  border-radius: 8px;
}
</style>
