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
    <p>
      Created At: <span class="font-bold">{{ product.meta?.createdAt }}</span>
    </p>
    <p>
      Updated At: <span class="font-bold">{{ product.meta?.updatedAt }}</span>
    </p>
    <p>
      Barcode: <span class="font-bold">{{ product.meta?.barcode }}</span>
    </p>
    <p>QR Code: <img :src="product.meta?.qrCode" :alt="product.meta?.qrCode" /></p>
  </div>
</template>

<style scoped>
.font-bold {
  font-weight: bold;
}
</style>
