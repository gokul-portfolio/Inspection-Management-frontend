import api from './api'

export const loginAPI = async formData => {
  const response = await api.post('/auth/login', formData)
  return response.data
}
