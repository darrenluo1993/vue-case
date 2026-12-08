<script setup>
import { onMounted, ref } from "vue"
import { listPosts } from "@/apis/DummyJSON/posts.js"

const posts = ref({})

onMounted(async () => {
  posts.value = await listPosts()
})
</script>

<template>
  <div>
    <h1>Posts</h1>
    <ul class="posts-list">
      <li v-for="post in posts.posts" :key="post.id" class="post-info">
        <h2>{{ post.title }}</h2>
        <p class="post-body">{{ post.body }}</p>
        <div class="post-stats">
          <span>Views: {{ post.views }}</span>
          <span>Likes: {{ post.reactions.likes }}</span>
          <span>Dislikes: {{ post.reactions.dislikes }}</span>
          <RouterLink :to="`/posts/comments/${post.id}`">View comments</RouterLink>
        </div>
        <div class="post-comments">
          <div v-for="comment in post.comments" :key="comment.id" class="post-comment">
            <p>{{ comment.body }}</p>
            <span>By {{ comment.user }}</span>
          </div>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.posts-list {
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
  align-items: center;
  justify-content: flex-end;
  gap: 1rem;
}
</style>
