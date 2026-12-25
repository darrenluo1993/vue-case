<script setup></script>

<template>
  <div class="container">
    <h1>Dashboard</h1>
    <p>Welcome to the dashboard!</p>
    <p>File path: <span class="font-bold">src/pages/(admin)/dashboard.vue</span></p>
    <p>Access path: <span class="font-bold">/dashboard</span></p>
    <p>The <span class="font-bold">(admin)</span> in the file path is the group name.</p>
    <router-link to="/settings">Go to Settings</router-link>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.font-bold {
  font-weight: bold;
}
</style>
