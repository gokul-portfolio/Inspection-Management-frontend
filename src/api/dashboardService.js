import api from '../api/api'

export const getDashboardMetrics = async () => {
  const response = await api.get('/dashboard')

  return response.data
}