<script setup>
import { onMounted, ref } from "vue"
import { useRouter } from "vue-router"
import { listUsers } from "@/apis/users.js"

const router = useRouter()

const users = ref([])

onMounted(async () => {
  users.value = await listUsers()
})

const viewUser = (id) => {
  router.push({ name: "UserView", params: { id } })
}

const editUser = (id) => {
  router.push({ name: "UserEdit", params: { id } })
}
</script>

<template>
  <div class="container">
    <h1>User List</h1>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Email</th>
          <th>Phone</th>
          <th>Website</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in users">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.email }}</td>
          <td>{{ user.phone }}</td>
          <td>
            <a :href="`https://${user.website}`" target="_blank">{{ user.website }}</a>
          </td>
          <td>
            <a href="javascript:void(0)" @click="viewUser(user.id)">View</a>
            <a href="javascript:void(0)" @click="editUser(user.id)">Edit</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th,
td {
  padding: 8px;
  border: 1px solid #ddd;
}

tr:nth-child(even) {
  background-color: #f2f2f2;
}

tr:hover {
  background-color: #dddddd;
}

th {
  color: white;
  text-align: left;
  padding-top: 12px;
  padding-bottom: 12px;
  background-color: #4caf50;
}

a {
  margin-right: 8px;
}

a:hover {
  text-decoration: underline;
}
</style>
