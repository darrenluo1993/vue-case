<script setup>
import { ref } from "vue"
import { getPost } from "@/apis/DummyJSON/posts.js"

definePage({
  props: true,
})

defineOptions({
  name: "PostDetails",
})

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const post = ref({})

const fetchPost = async () => {
  post.value = await getPost(props.id)
}

fetchPost()
</script>

<template>
  <div>
    <h1>Post Details</h1>
    <h2>{{ post.title }}</h2>
    <p class="post-body">{{ post.body }}</p>
    <div class="post-stats">
      <span class="post-tag" v-for="tag in post.tags" :key="tag">#{{ tag }}</span>
      <span>Views: {{ post.views }}</span>
      <span>Likes: {{ post.reactions.likes }}</span>
      <span>Dislikes: {{ post.reactions.dislikes }}</span>
    </div>
    <div class="post-operations">
      <RouterLink :to="`/posts/${post.id}/comments`">View comments</RouterLink>
      <RouterLink to="/posts">Back</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.post-body {
  text-align: justify;
}

.post-stats,
.post-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}

.post-tag {
  padding: 0.05rem 0.5rem;
  border-radius: 0.5rem;
  background-color: #eeeeee;
}
</style>
