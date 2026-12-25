<script setup>
import { ref } from "vue"
import { listProducts } from "@/apis/DummyJSON/products.js"

defineOptions({
  name: "Products",
})

const products = ref({})

const fetchProducts = async () => {
  products.value = await listProducts()
}

fetchProducts()
</script>

<template>
  <div>
    <h1>Products</h1>
    <div class="product-main">
      <ul class="product-list">
        <li v-for="product in products.products" :key="product.id" class="product-info">
          <h2>{{ product.title }}</h2>
          <img :src="product.thumbnail" alt="product.title" />
          <p>{{ product.description }}</p>
          <p class="font-bold">${{ product.price }}</p>
          <div class="product-operations">
            <RouterLink :to="`/products/${product.id}`">View details</RouterLink>
            <RouterLink :to="`/products/${product.id}/address`">View address</RouterLink>
            <RouterLink :to="`/products/${product.id}/bank`">View bank</RouterLink>
            <RouterLink :to="`/products/${product.id}/posts`">View posts</RouterLink>
          </div>
        </li>
      </ul>
      <RouterView />
    </div>
  </div>
</template>

<style scoped>
.product-main {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: space-around;
}

.product-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.product-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  padding: 10px;
  border-radius: 5px;
  border: 1px dashed #cccccc;
}

.font-bold {
  font-weight: bold;
}

.product-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}
</style>
