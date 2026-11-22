<script setup>
import { onMounted, ref } from "vue"
import { listPhotos } from "@/apis/photos.js"

const photos = ref([])
const loading = ref(true)
const error = ref(null)

onMounted(async () => {
  try {
    photos.value = await listPhotos()
  } catch (e) {
    error.value = e
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div id="photosList" class="container">
    <h1>Photos List</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">加载失败：{{ error.message }}</div>
    <template v-else>
      <div class="photo" v-for="photo in photos" :key="photo.id">
        <h2>{{ photo.title }}</h2>
        <img :src="photo.thumbnailUrl" :alt="photo.title" />
      </div>
    </template>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: 1rem;
  padding: 10px 0;
}

.photo {
  border: 1px solid #ccc;
  border-radius: 5px;
  padding: 10px;
}
</style>
