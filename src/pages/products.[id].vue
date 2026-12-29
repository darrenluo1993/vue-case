<script setup>
import { ref } from "vue"
import { getProduct } from "@/apis/DummyJSON/products.js"

definePage({
  props: true,
})

defineOptions({
  name: "ProductDetails",
})

const props = defineProps({
  id: {
    type: [String, Number],
    required: true,
  },
})

const product = ref({})

const fetchProduct = async () => {
  product.value = await getProduct(props.id)
}

fetchProduct()
</script>

<template>
  <div class="product-info">
    <h1>Product Details</h1>
    <h2>{{ product.title }}</h2>
    <img :src="product.thumbnail" :alt="product.title" />
    <p>{{ product.description }}</p>
    <p class="font-bold">${{ product.price }}</p>
    <div class="product-properties">
      <span>
        <span>Brand: </span>
        <span class="font-bold">{{ product.brand }}</span>
      </span>
      <span>
        <span>Category: </span>
        <span class="font-bold">{{ product.category }}</span>
      </span>
      <span>
        <span>Rating: </span>
        <span class="font-bold">{{ product.rating }}</span>
      </span>
      <span>
        <span>Stock: </span>
        <span class="font-bold">{{ product.stock }}</span>
      </span>
    </div>
    <div class="product-tags">
      <span class="product-tag" v-for="tag in product.tags" :key="tag">#{{ tag }}</span>
    </div>
    <div class="product-operations">
      <RouterLink to="/products">Back</RouterLink>
    </div>
  </div>
</template>

<style scoped>
.product-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
}

.product-properties {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;
}

.product-tags {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-start;
  gap: 0.5rem;
}

.product-tag {
  padding: 0.05rem 0.5rem;
  border-radius: 0.5rem;
  background-color: #eeeeee;
}

.font-bold {
  font-weight: bold;
}

.product-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
