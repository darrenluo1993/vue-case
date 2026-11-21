<script setup>
import CustomRouterLink from "@/views/UseLink/CustomRouterLink.vue"
</script>

<template>
  <div class="container">
    <h1>Custom Router Link</h1>
    <CustomRouterLink to="https://www.baidu.com">百度一下</CustomRouterLink>
    <CustomRouterLink to="/about">关于我们</CustomRouterLink>
    <CustomRouterLink to="/not-found">404</CustomRouterLink>
    <CustomRouterLink to="/BookInfo/id/159465/name/C语言编程入门?price=78.00">DynamicRouterWithParams Case 3</CustomRouterLink>
    <CustomRouterLink :to="{ name: 'Chapter', params: { chapters: ['1', '2', '3'] } }">DynamicRouterWithParams Case 4</CustomRouterLink>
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
