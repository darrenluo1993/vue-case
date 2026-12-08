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
  <div>
    <h1>Post Comments</h1>
    <ul class="post-comment-list">
      <li v-for="comment in postComments.comments" :key="comment.id" class="post-comment-info">
        <p class="post-comment-body">{{ comment.body }}</p>
        <div class="post-comment-stats">
          <span>Author: {{ comment.user.fullName }}({{ comment.user.username }})</span>
          <span>Likes: {{ comment.likes }}</span>
          <RouterLink to="/posts">Back</RouterLink>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.post-comment-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.post-comment-info {
  border-bottom: 1px solid #cccccc;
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
</style>
