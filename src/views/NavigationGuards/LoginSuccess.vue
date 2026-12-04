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
      <img :src="userInfo.image" alt="User Avatar" />
      <div>
        <span>Id: </span>
        <span>{{ userInfo.id }}</span>
      </div>
      <div>
        <span>Username: </span>
        <span>{{ userInfo.username }}</span>
      </div>
      <div>
        <span>First Name: </span>
        <span>{{ userInfo.firstName }}</span>
      </div>
      <div>
        <span>Last Name: </span>
        <span>{{ userInfo.lastName }}</span>
      </div>
      <div>
        <span>Gender: </span>
        <span>{{ userInfo.gender }}</span>
      </div>
      <div>
        <span>Email: </span>
        <span>{{ userInfo.email }}</span>
      </div>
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

.container > div {
  width: 55%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.container > div > span:nth-child(2) {
  font-weight: bold;
}
</style>
