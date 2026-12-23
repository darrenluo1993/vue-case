<script setup>
import { ref } from "vue"
import { listPostComments } from "@/apis/DummyJSON/posts.js"

definePage({
  props: true,
})

defineOptions({
  name: "PostComments",
})

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const postComments = ref({})

const fetchPostComments = async () => {
  postComments.value = await listPostComments(props.id)
}

fetchPostComments()
</script>

<template>
  <div class="container">
    <h1>Post Comments</h1>
    <ul class="post-comment-list">
      <li v-for="comment in postComments.comments" :key="comment.id" class="post-comment-info">
        <p class="post-comment-body">{{ comment.body }}</p>
        <div class="post-comment-stats">
          <span>Author: {{ comment.user.fullName }}({{ comment.user.username }})</span>
          <span>Likes: {{ comment.likes }}</span>
        </div>
      </li>
    </ul>
    <RouterLink to="/posts" class="back-link">Back</RouterLink>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
}

.post-comment-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-comment-info {
  border-bottom: 1px dashed #cccccc;
}

.post-comment-body {
  text-align: justify;
}

.post-comment-stats {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.back-link {
  margin-top: 15px;
  margin-left: auto;
}
</style>
