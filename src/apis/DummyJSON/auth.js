import apisBaseUrl from "./baseUrl.js"

const authApi = `${apisBaseUrl}/auth`

export const login = async (username, password) => {
  let result
  await fetch(`${authApi}/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      username: username,
      password: password,
      expiresInMins: 30, // optional, defaults to 60
    }),
    credentials: "include",
  })
    .then((response) =>
      response.json().then((json) => ({
        success: response.ok,
        status: response.status,
        data: json,
      })),
    )
    .then((response) => {
      result = response
      console.info(response)
    })
    .catch((error) => {
      console.error(error)
      result = { success: false, error: error }
    })
  return result
}
