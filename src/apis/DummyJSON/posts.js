import apisBaseUrl from "./baseUrl.js"

const postsApi = `${apisBaseUrl}/posts`

export const getPost = async (id) => {
  let data = {}
  await fetch(`${postsApi}/${id}`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
    .catch((error) => {
      console.error("Error fetching post:", error)
    })
  return data
}

export const listPosts = async () => {
  let data = {}
  await fetch(postsApi)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
    .catch((error) => {
      console.error("Error fetching posts:", error)
    })
  return data
}

export const listPostComments = async (id) => {
  let data = {}
  await fetch(`${postsApi}/${id}/comments`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
    .catch((error) => {
      console.error("Error fetching post comments:", error)
    })
  return data
}
