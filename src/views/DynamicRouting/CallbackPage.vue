<script setup>
import { useRoute } from "vue-router"

const route = useRoute()
</script>

<template>
  <div class="panel">
    <h2>{{ route.meta.title || "未命名路由" }}</h2>
    <p>{{ route.meta.note }}</p>
  </div>
</template>

<style scoped>
.panel {
  width: 100%;
  padding: 1rem;
  border: 1px solid #b37feb;
  border-radius: 8px;
  background-color: #f9f0ff;
}
</style>
