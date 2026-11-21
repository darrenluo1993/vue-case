<script setup>
import { computed } from "vue"
import { RouterLink, useLink } from "vue-router"

// 继承 RouterLink 的 props，确保能接收 to、replace 等参数
const props = defineProps({
  ...RouterLink.props,
  inactiveClass: String,
})

// 获取内部逻辑
const {
  // 解析出来的路由对象
  route,
  // 用在链接里的 href
  href,
  // 布尔类型的 ref 标识链接是否匹配当前路由
  isActive,
  // 布尔类型的 ref 标识链接是否严格匹配当前路由
  isExactActive,
  // 导航至该链接的函数
  navigate,
} = useLink(props)

// 扩展逻辑：判断是否为外部链接
const isExternalLink = computed(() => typeof props.to === "string" && props.to.startsWith("http"))
</script>

<template>
  <!-- 如果是外部链接，使用原生 a 标签新窗口打开 -->
  <a v-if="isExternalLink" :href="to" target="_blank">
    <slot />
  </a>
  <!-- 内部链接使用 useLink 提供的状态和方法 -->
  <a v-else :href="href" @click="navigate" :class="[isActive ? 'active-class' : inactiveClass]">
    <slot />
  </a>
</template>
