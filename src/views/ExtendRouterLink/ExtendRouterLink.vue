<script setup>
import CustomRouterLinkOAPI from "@/views/ExtendRouterLink/CustomRouterLinkOAPI.vue"
import CustomRouterLinkCAPI from "@/views/ExtendRouterLink/CustomRouterLinkCAPI.vue"
import CustomRouterLinkCAPITS from "@/views/ExtendRouterLink/CustomRouterLinkCAPITS.vue"
</script>

<template>
  <div class="container">
    <h1>Extend Router Link <span class="text-primary" title="Options API">OAPI</span></h1>
    <CustomRouterLinkOAPI activeClass="active-class" to="https://www.baidu.com">百度一下</CustomRouterLinkOAPI>
    <CustomRouterLinkOAPI activeClass="active-class" to="/about">关于我们</CustomRouterLinkOAPI>
    <CustomRouterLinkOAPI activeClass="active-class" to="/not-found">404</CustomRouterLinkOAPI>
    <CustomRouterLinkOAPI activeClass="active-class" to="/BookInfo/id/159465/name/C语言编程入门?price=78.00">DynamicRouterWithParams Case 3</CustomRouterLinkOAPI>
    <CustomRouterLinkOAPI activeClass="active-class" :to="{ name: 'Chapter', params: { chapters: ['1', '2', '3'] } }">DynamicRouterWithParams Case 4</CustomRouterLinkOAPI>
    <h1>Extend Router Link <span class="text-primary" title="Composition API">CAPI</span></h1>
    <CustomRouterLinkCAPI activeClass="active-class" to="https://www.baidu.com">百度一下</CustomRouterLinkCAPI>
    <CustomRouterLinkCAPI activeClass="active-class" to="/about">关于我们</CustomRouterLinkCAPI>
    <CustomRouterLinkCAPI activeClass="active-class" to="/not-found">404</CustomRouterLinkCAPI>
    <CustomRouterLinkCAPI activeClass="active-class" to="/BookInfo/id/159465/name/C语言编程入门?price=78.00">DynamicRouterWithParams Case 3</CustomRouterLinkCAPI>
    <CustomRouterLinkCAPI activeClass="active-class" :to="{ name: 'Chapter', params: { chapters: ['1', '2', '3'] } }">DynamicRouterWithParams Case 4</CustomRouterLinkCAPI>
    <h1>Extend Router Link <span class="text-primary" title="Composition API with TypeScript">CAPITS</span></h1>
    <CustomRouterLinkCAPITS activeClass="active-class" to="https://www.baidu.com">百度一下</CustomRouterLinkCAPITS>
    <CustomRouterLinkCAPITS activeClass="active-class" to="/about">关于我们</CustomRouterLinkCAPITS>
    <CustomRouterLinkCAPITS activeClass="active-class" to="/not-found">404</CustomRouterLinkCAPITS>
    <CustomRouterLinkCAPITS activeClass="active-class" to="/BookInfo/id/159465/name/C语言编程入门?price=78.00">DynamicRouterWithParams Case 3</CustomRouterLinkCAPITS>
    <CustomRouterLinkCAPITS activeClass="active-class" :to="{ name: 'Chapter', params: { chapters: ['1', '2', '3'] } }">DynamicRouterWithParams Case 4</CustomRouterLinkCAPITS>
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
.text-primary {
  color: red;
}
</style>
