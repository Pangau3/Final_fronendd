import axios from 'axios'


const api = axios.create({ baseURL: 'http://localhost:4000' })


export const getTopups = () => api.get('/topups')
export const getTopup = (id) => api.get(`/topups/${id}`)
export const createTopup = (data) => api.post('/topups', data)
export const updateTopup = (id, data) => api.put(`/topups/${id}`, data)
export const deleteTopup = (id) => api.delete(`/topups/${id}`)


export default api