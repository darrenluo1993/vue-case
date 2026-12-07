export default [
  {
    path: "/dynamicRouting",
    name: "DynamicRouting",
    component: () => import("@/views/DynamicRouting/DynamicRouting.vue"),
    children: [
      {
        path: "",
        name: "DynIntro",
        component: () => import("@/views/DynamicRouting/Intro.vue"),
      },
      {
        // 对应文档里的 /:articleName。先用参数路由接住 /dynamicRouting/about，
        // 之后再 addRoute 一条同位置的静态路由，需要 replace 才会换成新组件。
        path: ":articleName",
        name: "DynArticle",
        component: () => import("@/views/DynamicRouting/Article.vue"),
      },
    ],
  },
]
