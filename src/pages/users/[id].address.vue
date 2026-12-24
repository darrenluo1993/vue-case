<script setup>
import { ref } from "vue"
import { getUser } from "@/apis/DummyJSON/users.js"

definePage({
  props: true,
})

defineOptions({
  name: "UserAddress",
})

const props = defineProps({
  id: {
    type: [String, Number],
    required: true,
  },
})

const user = ref({})

const fetchUser = async () => {
  user.value = await getUser(props.id)
}

fetchUser()
</script>

<template>
  <div class="address-info">
    <h2>{{ user.firstName }} {{ user.lastName }}'s Address</h2>
    <div>
      <span>Address: </span>
      <span class="font-bold">{{ user.address?.address }}</span>
    </div>
    <div>
      <span>City: </span>
      <span class="font-bold">{{ user.address?.city }}</span>
    </div>
    <div>
      <span>State: </span>
      <span class="font-bold">{{ user.address?.state }}</span>
    </div>
    <div>
      <span>State Code: </span>
      <span class="font-bold">{{ user.address?.stateCode }}</span>
    </div>
    <div>
      <span>Postal Code: </span>
      <span class="font-bold">{{ user.address?.postalCode }}</span>
    </div>
    <div>
      <span>Coordinates: </span>
      <span class="font-bold">lat: {{ user.address?.coordinates?.lat }}, lng: {{ user.address?.coordinates?.lng }}</span>
    </div>
    <div>
      <span>Country: </span>
      <span class="font-bold">{{ user.address?.country }}</span>
    </div>
  </div>
</template>

<style scoped>
.address-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.5rem;
}

.font-bold {
  font-weight: bold;
}
</style>
