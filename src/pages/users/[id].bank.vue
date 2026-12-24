<script setup>
import { ref } from "vue"
import { getUser } from "@/apis/DummyJSON/users.js"

definePage({
  props: true,
})

defineOptions({
  name: "UserBank",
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
  <div class="bank-info">
    <h2>{{ user.firstName }} {{ user.lastName }}'s Bank</h2>
    <div>
      <span>Card Expire: </span>
      <span class="font-bold">{{ user.bank?.cardExpire }}</span>
    </div>
    <div>
      <span>Card Number: </span>
      <span class="font-bold">{{ user.bank?.cardNumber }}</span>
    </div>
    <div>
      <span>Card Type: </span>
      <span class="font-bold">{{ user.bank?.cardType }}</span>
    </div>
    <div>
      <span>Currency: </span>
      <span class="font-bold">{{ user.bank?.currency }}</span>
    </div>
    <div>
      <span>IBAN: </span>
      <span class="font-bold">{{ user.bank?.iban }}</span>
    </div>
  </div>
</template>

<style scoped>
.bank-info {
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
