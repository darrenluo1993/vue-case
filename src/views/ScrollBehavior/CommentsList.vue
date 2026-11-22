<script setup>
import { onMounted, ref } from "vue"
import { listComments } from "@/apis/comments.js"

const comments = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    comments.value = await listComments()
  } catch (e) {
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div id="commentsList" class="container">
    <h1>Comments List</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">加载失败：{{ error.message }}</div>
    <template v-else>
      <div class="comment" v-for="comment in comments" :key="comment.id">
        <h2>{{ comment.name }}</h2>
        <p>{{ comment.body }}</p>
        <p>{{ comment.email }}</p>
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

.comment {
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
}

.comment > p:last-child {
  text-align: right;
}
</style>
