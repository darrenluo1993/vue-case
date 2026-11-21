import DataFetchCAPI from "@/views/DataFetch/DataFetchCAPI.vue"
import DataFetchCAPI1 from "@/views/DataFetch/DataFetchCAPI1.vue"
import DataFetchOAPI from "@/views/DataFetch/DataFetchOAPI.vue"
import DataFetchOAPI1 from "@/views/DataFetch/DataFetchOAPI1.vue"
import DataFetchBeforeNavOAPI from "@/views/DataFetch/DataFetchBeforeNavOAPI.vue"

export default [
  {
    path: "/dataFetchCAPI/:id",
    name: "DataFetchCAPI",
    component: DataFetchCAPI,
    meta: {
      transition: "slide-fade",
    },
  },
  {
    path: "/dataFetchCAPI1/:id",
    name: "DataFetchCAPI1",
    props: true, // ← 关键：把 route.params 作为 props 传给组件
    component: DataFetchCAPI1,
    meta: {
      transition: "bounce",
    },
  },
  {
    path: "/dataFetchOAPI/:id",
    name: "DataFetchOAPI",
    component: DataFetchOAPI,
  },
  {
    path: "/dataFetchOAPI1/:id",
    name: "DataFetchOAPI1",
    props: true, // ← 关键：把 route.params 作为 props 传给组件
    component: DataFetchOAPI1,
  },
  {
    path: "/dataFetchBeforeNavOAPI/:id",
    name: "DataFetchBeforeNavOAPI",
    component: DataFetchBeforeNavOAPI,
  },
]
