import { fileURLToPath, URL } from "node:url"

import { defineConfig } from "vite"
import vue from "@vitejs/plugin-vue"
import vueRouter from "vue-router/vite"
import vueDevTools from "vite-plugin-vue-devtools"

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vueRouter({
      // 全局设置扩展名
      extensions: [".vue", ".md"],
      // 请注意，提供的文件夹必须是分开的，一个 路由文件夹 不能包含另一个指定的 路由文件夹。如果你需要进一步的定制，可以尝试 definePage()。
      routesFolder: [
        "src/pages",
        "src/monitor",
        {
          src: "src/admin/routes",
          // 注意可以有尾部斜杠，但绝无头部斜杠
          path: "admin/",
          // src/admin/routes/dashboard.vue -> /admin/dashboard
        },
        {
          src: "src/docs",
          // 可以添加参数
          path: "docs/:lang/",
          // src/docs/introduction.vue -> /docs/:lang/introduction
        },
        {
          src: "src/promos",
          // 可以省略尾部斜杠
          path: "promos-",
          // src/promos/black-friday.vue -> /promos-black-friday
        },
      ],
    }),
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
})
