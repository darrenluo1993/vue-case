<script setup>
import { ref } from "vue"
import { getUser } from "@/apis/DummyJSON/users.js"

definePage({
  props: true,
})

defineOptions({
  name: "UserDetails",
})

const props = defineProps({
  id: {
    type: [String, Number],
    required: true,
  },
})

const user = ref({})

const fetchUser = async () => {
  user.value = await getUser(props.id)
}

fetchUser()
</script>

<template>
  <div class="user-info">
    <h1>User Details</h1>
    <h2>{{ user.firstName }} {{ user.lastName }}</h2>
    <div>
      <span>Maiden Name: </span>
      <span class="font-bold">{{ user.maidenName }}</span>
    </div>
    <div>
      <span>Username: </span>
      <span class="font-bold">{{ user.username }}</span>
    </div>
    <div>
      <span>Age: </span>
      <span class="font-bold">{{ user.age }}</span>
    </div>
    <div>
      <span>Gender: </span>
      <span class="font-bold">{{ user.gender }}</span>
    </div>
    <div>
      <span>Phone: </span>
      <span class="font-bold">{{ user.phone }}</span>
    </div>
    <div>
      <span>Email: </span>
      <span class="font-bold">{{ user.email }}</span>
    </div>
    <div>
      <span>Birth Date: </span>
      <span class="font-bold">{{ user.birthDate }}</span>
    </div>
    <div>
      <span>Height: </span>
      <span class="font-bold">{{ user.height }} cm</span>
    </div>
    <div>
      <span>Weight: </span>
      <span class="font-bold">{{ user.weight }} kg</span>
    </div>
    <div class="user-operations">
      <RouterLink to="/users">Back</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
}

.font-bold {
  font-weight: bold;
}

.user-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
