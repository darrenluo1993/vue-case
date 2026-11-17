<script setup>
import { useRouter } from "vue-router"
import { useUserStore } from "@/stores/user.js"

const router = useRouter()
const userStore = useUserStore()

const userInfo = userStore.userInfo

const logout = () => {
  userStore.logout()
  router.push("/login")
}
</script>

<template>
  <div class="container">
    <template v-if="userStore.isLoggedIn">
      <h1>LoginSuccess</h1>
      <span>Username: {{ userInfo.username }}</span>
      <span>Name: {{ userInfo.name }}</span>
      <span>Gender: {{ userInfo.gender }}</span>
      <span>Age: {{ userInfo.age }}</span>
      <button @click="logout">Logout</button>
    </template>
    <template v-else>
      <h1>Tips</h1>
      <p>You are not logged in.</p>
    </template>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
