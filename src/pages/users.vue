<script setup>
import { ref } from "vue"
import { listUsers } from "@/apis/DummyJSON/users.js"

defineOptions({
  name: "Users",
})

const users = ref({})

const fetchUsers = async () => {
  users.value = await listUsers()
}

fetchUsers()
</script>

<template>
  <div>
    <h1>Users</h1>
    <div class="user-main">
      <ul class="user-list">
        <li v-for="user in users.users" :key="user.id" class="user-info">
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
            <RouterLink :to="`/users/${user.id}`">View details</RouterLink>
            <RouterLink :to="`/users/${user.id}/address`">View address</RouterLink>
            <RouterLink :to="`/users/${user.id}/bank`">View bank</RouterLink>
            <RouterLink :to="`/users/${user.id}/posts`">View posts</RouterLink>
          </div>
        </li>
      </ul>
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.user-main {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-around;
}

.user-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  border-bottom: 1px solid #cccccc;
}

.font-bold {
  font-weight: bold;
}

.user-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
</style>
