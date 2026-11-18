<script setup>
import { ref, watch } from "vue"
import { useRoute } from "vue-router"
import { getPost } from "@/apis/posts.js"

defineOptions({
  name: "DataFetchCAPI",
})

const route = useRoute()

const loading = ref(false)
const post = ref(null)
const error = ref(null)

// 侦听路由的参数，以便再次获取数据
watch(() => route.params.id, fetchPost, { immediate: true })

async function fetchPost(id) {
  loading.value = true
  post.value = null
  error.value = null
  try {
    post.value = await getPost(id)
  } catch (err) {
    error.value = err.toString()
  } finally {
    loading.value = false
  }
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
