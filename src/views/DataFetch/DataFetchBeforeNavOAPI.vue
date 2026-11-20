<script>
import { ElMessage } from "element-plus"
import { getPost } from "@/apis/posts.js"

export default {
  name: "DataFetchBeforeNavOAPI",
  data() {
    return {
      loading: true,
      post: null,
      error: null,
    }
  },
  async beforeRouteEnter(to, from, next) {
    ElMessage.success("beforeRouteEnter.")
    try {
      const post = await getPost(to.params.id)
      next((vm) => {
        // 此处等待500毫秒，是为了展示loading效果
        setTimeout(() => {
          vm.setLoading(false)
          vm.setPost(post)
          vm.setError(null)
        }, 500)
      })
    } catch (err) {
      next((vm) => {
        // 此处等待500毫秒，是为了展示loading效果
        setTimeout(() => {
          vm.setLoading(false)
          vm.setPost(null)
          vm.setError(err)
        }, 500)
      })
    }
  },
  async beforeRouteUpdate(to, from, next) {
    ElMessage.success("beforeRouteUpdate.")
    this.loading = true
    this.post = null
    this.error = null
    await getPost(to.params.id)
      .then((post) => {
        this.setLoading(false)
        this.setPost(post)
        this.setError(null)
      })
      .catch((err) => {
        this.setLoading(false)
        this.setPost(null)
        this.setError(err)
      })
  },
  methods: {
    setLoading(loading) {
      this.loading = loading
    },
    setPost(post) {
      this.post = post
    },
    setError(err) {
      this.error = err?.toString() ?? err
    },
  },
}
</script>

<template>
  <div class="post">
    <div v-if="loading" class="loading">Loading...</div>
    <div v-else-if="error" class="error">Error: {{ error }}</div>
    <div v-else-if="post" class="content">
      <h2>{{ post.title }}</h2>
      <p>{{ post.body }}</p>
    </div>
  </div>
</template>

<style scoped>
.post {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.loading {
  font-size: 20px;
  font-weight: bold;
}
.error {
  color: red;
  font-weight: bold;
}
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
