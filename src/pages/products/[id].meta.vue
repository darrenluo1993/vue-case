<script setup>
import { ref } from "vue"
import { getProduct } from "@/apis/DummyJSON/products.js"

definePage({
  props: true,
})

defineOptions({
  name: "ProductMeta",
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
    <h1>Meta</h1>
    <div>
      Created At: <span class="font-bold">{{ product.meta?.createdAt }}</span>
    </div>
    <div>
      Updated At: <span class="font-bold">{{ product.meta?.updatedAt }}</span>
    </div>
    <div>
      Barcode: <span class="font-bold">{{ product.meta?.barcode }}</span>
    </div>
    <img :src="product.meta?.qrCode" :alt="product.meta?.qrCode" />
  </div>
</template>

<style scoped>
.font-bold {
  font-weight: bold;
}
</style>
