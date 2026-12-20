import axios from 'axios'
const api = axios.create({ baseURL: 'http://localhost:8080/api' })
export const getProducts = () => api.get('/products').then(r => r.data)
export const createProduct = data => api.post('/products', data).then(r => r.data)
export const updateProduct = (id, data) => api.put(`/products/${id}`, data).then(r => r.data)
export const deleteProduct = id => api.delete(`/products/${id}`)
export const getCategories = () => api.get('/categories').then(r => r.data)
