import axios from 'axios'

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api/policies',
  timeout: 5000
})

export const getPolicies = () => API.get('/')
export const getPolicy = (numeroPoliza) => API.get(`/${numeroPoliza}`)
export const createPolicy = (data) => API.post('/', data)
export const updatePolicy = (numeroPoliza, data) => API.put(`/${numeroPoliza}`, data)
export const deletePolicy = (numeroPoliza) => API.delete(`/${numeroPoliza}`)
