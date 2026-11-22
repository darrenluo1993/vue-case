import apisBaseUrl from "./baseUrl.js"

const photosApi = `${apisBaseUrl}/photos`

export const getPhoto = async (id) => {
  let data
  await fetch(`${photosApi}/${id}`)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}

export const listPhotos = async () => {
  let data
  await fetch(photosApi)
    .then((response) => response.json())
    .then((json) => {
      data = json
      console.log(json)
    })
  return data
}
