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
          <img :src="product.thumbnail" :alt="product.title" />
          <p>{{ product.description }}</p>
          <p class="font-bold">${{ product.price }}</p>
          <div class="product-operations">
            <RouterLink :to="`/products/${product.id}`">View details</RouterLink>
            <RouterLink :to="`/products/${product.id}/dimensions`">View dimensions</RouterLink>
            <RouterLink :to="`/products/${product.id}/reviews`">View reviews</RouterLink>
            <RouterLink :to="`/products/${product.id}/meta`">View meta</RouterLink>
          </div>
        </li>
      </ul>
      <RouterView name="dimensions" class="dimensions-view" />
      <RouterView name="reviews" class="reviews-view" />
      <RouterView class="default-view" />
    </div>
  </div>
</template>

<style scoped>
.product-main {
  display: flex;
  flex-direction: row;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 2rem;
}

.product-list {
  width: 50%;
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

.dimensions-view {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  padding: 10px;
  border-radius: 5px;
  border: 1px dashed purple;
}

.reviews-view {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  padding: 10px;
  border-radius: 5px;
  border: 1px dashed chocolate;
}

.default-view {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
  padding: 10px;
  border-radius: 5px;
  border: 1px dashed #409eff;
}
</style>
