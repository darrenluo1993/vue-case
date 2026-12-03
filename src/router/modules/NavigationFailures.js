export default [
  {
    path: "/UserList",
    name: "UserList",
    component: () => import("@/views/NavigationFailures/UserList.vue"),
  },
  {
    path: "/UserView/:id",
    name: "UserView",
    props: true,
    component: () => import("@/views/NavigationFailures/UserView.vue"),
  },
  {
    path: "/UserEdit/:id",
    name: "UserEdit",
    props: true,
    component: () => import("@/views/NavigationFailures/UserEdit.vue"),
  },
]
