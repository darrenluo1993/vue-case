import PostsList from "@/views/ScrollBehavior/PostsList.vue"
import CommentsList from "@/views/ScrollBehavior/CommentsList.vue"
import PhotosList from "@/views/ScrollBehavior/PhotosList.vue"

export default [
  {
    path: "/postsList",
    name: "PostsList",
    component: PostsList,
  },
  {
    path: "/commentsList",
    name: "CommentsList",
    component: CommentsList,
  },
  {
    path: "/photosList",
    name: "PhotosList",
    component: PhotosList,
  },
]
