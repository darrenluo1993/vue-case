<script setup>
import { ref, watch } from "vue"
import { getPost } from "@/apis/posts.js"

defineOptions({
  name: "DataFetchCAPI1",
})

// 用 props 接收路由参数
const props = defineProps({
  id: {
    type: Number,
    required: true,
  },
})

const loading = ref(false)
const post = ref(null)
const error = ref(null)

// const / let 声明的函数表达式存放在（TDZ 暂时性死区）
// 函数表达式不提升，因此不能在声明之前调用
const fetchPost = async (id) => {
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

// 侦听路由的参数，以便再次获取数据
watch(() => props.id, fetchPost, { immediate: true })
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
