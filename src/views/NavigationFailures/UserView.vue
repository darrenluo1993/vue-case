<script setup>
import { onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import { getUser } from "@/apis/users.js"

defineOptions({
  name: "UserView",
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
  router.push("/UserList")
}
</script>

<template>
  <div class="container">
    <h1>User View</h1>
    <div>
      <span>ID: </span>
      <span>{{ user.id }}</span>
    </div>
    <div>
      <span>Name: </span>
      <span>{{ user.name }}</span>
    </div>
    <div>
      <span>Email: </span>
      <span>{{ user.email }}</span>
    </div>
    <div>
      <span>Phone: </span>
      <span>{{ user.phone }}</span>
    </div>
    <div>
      <span>Website: </span>
      <span>
        <a :href="`https://${user.website}`" target="_blank">{{ user.website }}</a>
      </span>
    </div>
    <button @click="gotoUserList">Goto User List</button>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 14px;
}

.container > div {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.container > div > span:first-child {
  font-weight: bold;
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
