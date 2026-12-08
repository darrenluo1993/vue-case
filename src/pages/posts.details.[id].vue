<script setup>
import {ref, onMounted} from "vue"
import {getPost} from "@/apis/DummyJSON/posts.js"

const post = ref({})
onMounted(async () => {
  post.value = await getPost(1)
})

</script>

<template>
  <div>
    <h1>Post Details</h1>
    <h2>{{ post.title }}</h2>
    <p class="post-body">{{ post.body }}</p>
  </div>
</template>

<style scoped></style>
