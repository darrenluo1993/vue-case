<script setup>
import { ref } from "vue"
import { useRouter } from "vue-router"
import { useUserStore } from "@/stores/user.js"

const router = useRouter()
const userStore = useUserStore()

const hint = ref(null)
const loginForm = ref({
  username: null,
  password: null,
})

const login = async () => {
  if (loginForm.value.username && loginForm.value.password) {
    hint.value = "Logging in..."
    let result = await userStore.login(loginForm.value)
    if (result === 1) {
      hint.value = "Login successful!"
      router.push({ name: "LoginSuccess" })
    } else if (result === -1) {
      hint.value = "Invalid username or password!"
    } else {
      hint.value = "Please enter both username and password!"
    }
  } else {
    hint.value = "Please enter both username and password!"
  }
}
</script>

<template>
  <div class="container">
    <form @submit.prevent="login">
      <h1>Login</h1>
      <div><span>Username: </span><input type="text" v-model="loginForm.username" /></div>
      <div><span>Password: </span><input type="password" v-model="loginForm.password" /></div>
      <div v-show="hint" class="hint">{{ hint }}</div>
      <button type="submit">Login</button>
      <!--<button type="button" @click="login">Login</button>-->
    </form>
  </div>
</template>

<style scoped>
.container,
.container > form {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
.hint {
  color: red;
}
</style>
