<script>
export default {
  name: "OrderList",
}
</script>

<template>
  <div class="container">
    <h1>Order List</h1>
    <p>This is the Order List page.</p>
    <router-link to="/orderList/orderDetails/123456">Order Details</router-link>
    <router-link to="/orderList/orderEdit/234567">Order Edit</router-link>
    <router-link to="/orderList/orderDelete/345678">Order Delete</router-link>

    <router-view />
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
