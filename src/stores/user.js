import { defineStore } from "pinia"

export const useUserStore = defineStore("user", {
  state: () => ({
    token: localStorage.getItem("token") || null,
    userInfo: JSON.parse(localStorage.getItem("userInfo") || null),
  }),
  getters: {
    isLoggedIn: (state) => !!state.token,
  },
  actions: {
    login(loginForm) {
      debugger
      if (!loginForm || typeof loginForm !== "object" || Object.keys(loginForm).length === 0) {
        return 0
      }
      let username = loginForm.username
      if (username === "darrenluo" && loginForm.password === "abcd1234") {
        this.token = username + Date.now()
        this.userInfo = { ...loginForm, name: "Darren Luo", gender: "male", age: 18 }
        localStorage.setItem("token", this.token)
        localStorage.setItem("userInfo", JSON.stringify(this.userInfo))
        return 1
      }
      return -1
    },
    logout() {
      this.token = null
      this.userInfo = null
      localStorage.removeItem("token")
      localStorage.removeItem("userInfo")
    },
  },
})
