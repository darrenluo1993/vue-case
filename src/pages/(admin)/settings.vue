<script setup></script>

<template>
  <div class="container">
    <h1>Settings</h1>
    <p>Welcome to the settings!</p>
    <p>File path: <span class="font-bold">src/pages/(admin)/settings.vue</span></p>
    <p>Access path: <span class="font-bold">/settings</span></p>
    <p>The <span class="font-bold">(admin)</span> in the file path is the group name.</p>
    <router-link to="/dashboard">Go to Dashboard</router-link>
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
