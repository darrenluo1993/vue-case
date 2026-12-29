<script setup>
import { ref } from "vue"
import { getProduct } from "@/apis/DummyJSON/products.js"

definePage({
  props: true,
})

defineOptions({
  name: "ProductReviews",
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
  <div>
    <h1>Reviews</h1>
    <ul>
      <li v-for="review in product.reviews" :key="review.comment">
        <h2>{{ review.comment }}</h2>
        <div>
          Rating: <span class="font-bold">{{ review.rating }}</span>
        </div>
        <div>
          Date: <span class="font-bold">{{ review.date }}</span>
        </div>
        <div>
          Reviewer: <span class="font-bold">{{ review.reviewerName }} ({{ review.reviewerEmail }})</span>
        </div>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.font-bold {
  font-weight: bold;
}
</style>
