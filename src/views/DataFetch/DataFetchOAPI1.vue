<script>
import { getPost } from "@/apis/posts.js"

export default {
  name: "DataFetchOAPI1",
  props: {
    id: {
      type: Number,
      required: true,
    },
  },
  data() {
    return {
      loading: false,
      post: null,
      error: null,
    }
  },
  created() {
    // 侦听路由的参数，以便再次获取数据
    this.$watch(
      () => this.id,
      this.fetchPost,
      // 组件创建完后获取数据，
      // 此时 data 已经被监听了
      { immediate: true },
    )
  },
  methods: {
    async fetchPost(id) {
      this.loading = true
      this.post = null
      this.error = null
      try {
        this.post = await getPost(id)
      } catch (err) {
        this.error = err.toString()
      } finally {
        this.loading = false
      }
    },
  },
}
</script>

<template>
  <div class="post">
    <div v-if="loading" class="loading">Loading...</div>

    <div v-if="error" class="error">{{ error }}</div>

    <div v-if="post" class="content">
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
