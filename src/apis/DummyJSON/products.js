import apisBaseUrl from "./baseUrl.js"

const productsApi = `${apisBaseUrl}/products`

export const getProduct = async (id) => {
  let data
  await fetch(`${productsApi}/${id}`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}

export const listProducts = async () => {
  let data
  await fetch(productsApi)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}
