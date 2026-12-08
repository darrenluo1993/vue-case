<script setup>
import { ref } from "vue"
import { listPosts } from "@/apis/DummyJSON/posts.js"

defineOptions({
  name: "Posts",
})

const posts = ref({})

const fetchPosts = async () => {
  posts.value = await listPosts()
}

fetchPosts()
</script>

<template>
  <div>
    <h1>Posts</h1>
    <ul class="post-list">
      <li v-for="post in posts.posts" :key="post.id" class="post-info">
        <h2>{{ post.title }}</h2>
        <p class="post-body">{{ post.body }}</p>
        <div class="post-stats">
          <div class="post-reactions">
            <span>Views: {{ post.views }}</span>
            <span>Likes: {{ post.reactions.likes }}</span>
            <span>Dislikes: {{ post.reactions.dislikes }}</span>
          </div>
          <div class="post-operations">
            <RouterLink :to="`/posts/${post.id}`">View details</RouterLink>
            <RouterLink :to="`/posts/comments/${post.id}`">View comments</RouterLink>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.post-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-info {
  border-bottom: 1px solid #cccccc;
}

.post-body {
  text-align: justify;
}

.post-stats {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: center;
}

.post-reactions,
.post-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
</style>
