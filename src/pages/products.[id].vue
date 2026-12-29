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
    <p>
      Price: <span class="font-bold">${{ product.price }}</span>
      <span>, </span>
      Discount Percentage: <span class="font-bold">{{ product.discountPercentage }}%</span>
    </p>
    <p>
      Discount Price: <span class="font-bold color-red">${{ (product.price * (product.discountPercentage / 100)).toFixed(2) }}</span>
    </p>
    <p>
      Weight: <span class="font-bold">{{ product.weight * 10 }} g</span>
    </p>
    <p>
      Brand: <span class="font-bold">{{ product.brand }}</span>
      <span>, </span>
      Category: <span class="font-bold">{{ product.category }}</span>
      <span>, </span>
      Rating: <span class="font-bold">{{ product.rating }}</span>
    </p>
    <p>
      Stock: <span class="font-bold">{{ product.stock }}</span>
      <span>, </span>
      SKU: <span class="font-bold">{{ product.sku }}</span>
    </p>
    <p>
      Availability Status: <span class="font-bold">{{ product.availabilityStatus }}</span>
    </p>
    <p>
      Shipping Information: <span class="font-bold">{{ product.shippingInformation }}</span>
    </p>
    <p>
      Warranty Information: <span class="font-bold">{{ product.warrantyInformation }}</span>
    </p>
    <p>
      Minimum Order Quantity: <span class="font-bold">{{ product.minimumOrderQuantity }}</span>
    </p>
    <p>
      Return Policy: <span class="font-bold">{{ product.returnPolicy }}</span>
    </p>
    <div class="product-tags">
      <span class="product-tag" v-for="tag in product.tags" :key="tag">#{{ tag }}</span>
    </div>
    <h3>Dimensions</h3>
    <p>
      Width: <span class="font-bold">{{ product.dimensions?.width }} cm</span>
      <span>, </span>
      Height: <span class="font-bold">{{ product.dimensions?.height }} cm</span>
      <span>, </span>
      Depth: <span class="font-bold">{{ product.dimensions?.depth }} cm</span>
    </p>
    <h3>Reviews</h3>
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
    <h3>Meta</h3>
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

.color-red {
  color: red;
}

.product-operations {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: flex-end;
  gap: 0.5rem;
}
</style>
