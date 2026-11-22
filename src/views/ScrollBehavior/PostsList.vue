<script setup>
import { onMounted, ref } from "vue"
import { listPosts } from "@/apis/posts.js"

const posts = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    posts.value = await listPosts()
  } catch (e) {
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div id="postsList" class="container">
    <h1>PostsList</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">加载失败：{{ error.message }}</div>
    <template v-else>
      <div class="post" v-for="post in posts" :key="post.id">
        <h2>{{ post.title }}</h2>
        <p>{{ post.body }}</p>
      </div>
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
  padding: 10px 0;
}

.post {
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
  margin-top: 10px;
}
</style>
