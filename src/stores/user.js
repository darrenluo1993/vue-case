import { defineStore } from "pinia"
import { login } from "@/apis/DummyJSON/auth.js"

export const useUserStore = defineStore("user", {
  state: () => ({
    accessToken: localStorage.getItem("accessToken") || null,
    refreshToken: localStorage.getItem("refreshToken") || null,
    userInfo: JSON.parse(localStorage.getItem("userInfo") || null),
  }),
  getters: {
    isLoggedIn: (state) => !!state.accessToken,
  },
  actions: {
    async login(loginForm) {
      if (!loginForm || typeof loginForm !== "object" || Object.keys(loginForm).length === 0) {
        return 0
      }
      let result = await login(loginForm.username, loginForm.password)
      if (result.success) {
        this.userInfo = result.data
        this.accessToken = this.userInfo.accessToken
        this.refreshToken = this.userInfo.refreshToken
        localStorage.setItem("accessToken", this.accessToken)
        localStorage.setItem("refreshToken", this.refreshToken)
        localStorage.setItem("userInfo", JSON.stringify(this.userInfo))
        return 1
      }
      return -1
      // let username = loginForm.username
      // if (username === "darrenluo" && loginForm.password === "abcd1234") {
      //   this.token = username + Date.now()
      //   this.userInfo = { ...loginForm, name: "Darren Luo", gender: "male", age: 18 }
      //   localStorage.setItem("token", this.token)
      //   localStorage.setItem("userInfo", JSON.stringify(this.userInfo))
      //   return 1
      // }
      // return -1
    },
    logout() {
      this.userInfo = null
      this.accessToken = null
      this.refreshToken = null
      localStorage.removeItem("userInfo")
      localStorage.removeItem("accessToken")
      localStorage.removeItem("refreshToken")
    },
  },
})
