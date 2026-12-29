<script setup>
import { ref } from "vue"
import { getProduct } from "@/apis/DummyJSON/products.js"

definePage({
  props: true,
})

defineOptions({
  name: "ProductDimensions",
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
    <h1>Dimensions</h1>
    <div>
      Width: <span class="font-bold">{{ product.dimensions?.width }} cm</span>
    </div>
    <div>
      Height: <span class="font-bold">{{ product.dimensions?.height }} cm</span>
    </div>
    <div>
      Depth: <span class="font-bold">{{ product.dimensions?.depth }} cm</span>
    </div>
  </div>
</template>

<style scoped>
.font-bold {
  font-weight: bold;
}
</style>
