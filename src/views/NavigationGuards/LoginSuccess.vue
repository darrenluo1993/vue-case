<script setup>
import { useRouter } from "vue-router"
import { useUserStore } from "@/stores/user.js"

const router = useRouter()
const userStore = useUserStore()

const logout = () => {
  userStore.logout()
  router.push("/login")
}
</script>

<template>
  <div class="container">
    <div v-if="userStore.isLoggedIn">
      <h1>LoginSuccess</h1>
      <span>Username: {{ userStore.userInfo.username }}</span>
      <span>Name: {{ userStore.userInfo.name }}</span>
      <span>Gender: {{ userStore.userInfo.gender }}</span>
      <span>Age: {{ userStore.userInfo.age }}</span>
      <button @click="logout">退出</button>
    </div>
    <div v-else>
      <h1>Tips</h1>
      <p>You are not logged in.</p>
    </div>
  </div>
</template>

<style scoped>
.container,
.container > div {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
