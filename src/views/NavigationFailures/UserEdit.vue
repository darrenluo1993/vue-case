<script setup>
import { onMounted, ref } from "vue"
import { isNavigationFailure, NavigationFailureType, onBeforeRouteLeave, useRouter } from "vue-router"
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

const gotoUserList = async () => {
  let failure = await router.push({ name: "UserList" })
  if (failure) {
    ElMessage.error("Navigation aborted.")
  } else {
    ElMessage.success("Navigation successful.")
  }
  if (isNavigationFailure(failure, NavigationFailureType.aborted)) {
    ElMessage.error("Navigation aborted. (isNavigationFailure(failure, NavigationFailureType.aborted))")
  }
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
    <div>
      <span>Name: </span>
      <input v-model="user.name" />
    </div>
    <div>
      <span>Email: </span>
      <input v-model="user.email" />
    </div>
    <div>
      <span>Phone: </span>
      <input v-model="user.phone" />
    </div>
    <div>
      <span>Website: </span>
      <input v-model="user.website" />
    </div>
    <button @click="gotoUserList">Goto User List</button>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 14px;
}

.container > div {
  width: 50%;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 10px;
}

.container > div > span:first-child {
  font-weight: bold;
}

input {
  padding: 5px 10px;
  border-radius: 5px;
  border: 1px solid hsla(160, 100%, 37%, 0.5);
}

input:focus {
  outline: none;
  border-color: hsla(160, 100%, 37%, 1);
  background-color: hsla(160, 100%, 37%, 0.05);
}

button {
  color: white;
  border: none;
  border-radius: 5px;
  cursor: pointer;
  padding: 5px 10px;
  background-color: hsla(160, 100%, 37%, 1);
}
</style>
