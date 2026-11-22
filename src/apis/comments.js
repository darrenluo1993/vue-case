import apisBaseUrl from "./baseUrl.js"

const commentsApi = `${apisBaseUrl}/comments`

export const getComment = async (id) => {
  let data
  await fetch(`${commentsApi}/${id}`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}

export const listComments = async () => {
  let data
  await fetch(commentsApi)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}
