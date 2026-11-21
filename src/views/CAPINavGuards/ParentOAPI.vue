<script>
import { ElMessage } from "element-plus"
import SubOAPI from "@/views/CAPINavGuards/SubOAPI.vue"
import SubCAPI from "@/views/CAPINavGuards/SubCAPI.vue"

export default {
  name: "ParentOAPI",
  components: {
    SubOAPI,
    SubCAPI,
  },
  beforeRouteLeave(to, from) {
    ElMessage.success("ParentOAPI beforeRouteLeave.")
    return true
  },
}
</script>

<template>
  <div class="container">
    <h1>ParentOAPI</h1>
    <SubOAPI />
    <SubCAPI />
  </div>
</template>

<style scoped>
.container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 1rem;
}
</style>
