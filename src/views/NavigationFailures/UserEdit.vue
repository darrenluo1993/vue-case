<script setup>
import { onMounted, ref } from "vue"
import { onBeforeRouteLeave, useRouter } from "vue-router"
import { getUser } from "@/apis/users.js"
import { ElMessage, ElMessageBox } from "element-plus"

defineOptions({
  name: "UserEdit",
})

const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const router = useRouter()

const user = ref({})

onMounted(async () => {
  user.value = await getUser(props.id)
})

const gotoUserList = () => {
  router.push({ name: "UserList" })
}

onBeforeRouteLeave(async (to, from) => {
  // 在导航离开渲染该组件的对应路由时调用
  // 与 `beforeRouteUpdate` 一样，它可以访问组件实例 `this`
  let result = true
  await ElMessageBox.confirm("Do you really want to leave? You have unsaved changes!", "Warning", {
    confirmButtonText: "OK",
    cancelButtonText: "Cancel",
    type: "warning",
  })
    .then(() => {
      ElMessage.warning("Leave continue.")
    })
    .catch(() => {
      ElMessage.success("Leave canceled.")
      result = false
    })
  return result
})
</script>

<template>
  <div class="container">
    <h1>User Edit</h1>
    <div><span>Name: </span><input v-model="user.name" /></div>
    <div><span>Email: </span><input v-model="user.email" /></div>
    <button @click="gotoUserList">Goto User List</button>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
</style>
