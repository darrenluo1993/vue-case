import apisBaseUrl from "./baseUrl.js"

const usersApi = `${apisBaseUrl}/users`

export const getUser = async (id) => {
  let data
  await fetch(`${usersApi}/${id}`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}

export const listUsers = async () => {
  let data
  await fetch(usersApi)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}
