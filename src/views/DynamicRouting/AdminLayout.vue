<script setup>
import { RouterView } from "vue-router"
</script>

<template>
  <div class="panel">
    <h2>Admin</h2>
    <p>父路由。子路由通过 <code>router.addRoute('DynAdmin', child)</code> 加进来，效果和写在 <code>children</code> 里一样。</p>
    <RouterView />
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px solid #409eff;
  border-radius: 8px;
}
</style>
