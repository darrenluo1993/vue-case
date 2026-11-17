<script>
export default {
  name: "OrderDelete",
  props: {
    orderId: {
      type: String,
      required: true,
    },
  },
}
</script>

<template>
  <div class="container">
    <h1>Order Delete</h1>
    <p>This is the Order Delete page.</p>
    <p>Order ID: {{ orderId }}</p>
    <router-link to="/orderList">Back to Order List</router-link>
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
