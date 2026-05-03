import axios from 'axios'

const BASE_URL = import.meta.env.VITE_BACKEND_URL ?? 'http://api-gateway:8081'

export const axiosAPI = (withCredentials?: boolean) => {
  const api = axios.create({
    baseURL: BASE_URL,
    withCredentials,
  })

  return {
    api,
  }
}
