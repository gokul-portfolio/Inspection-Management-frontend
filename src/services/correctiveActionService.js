import api from '../api/api'

// Get All Actions
export const getCorrectiveActions = async () => {
  const response = await api.get('/actions')
  return response.data
}

// Get Single Action
export const getCorrectiveActionById = async id => {
  const response = await api.get(`/actions/${id}`)
  return response.data
}

// Create Action
export const createAction = async data => {
  const response = await api.post('/actions', data)
  return response.data
}

// Update Action
export const updateCorrectiveAction = async (id, data) => {
  const response = await api.put(`/actions/${id}`, data)
  return response.data
}

// Update Status
export const updateCorrectiveActionStatus = async (
  id,
  status
) => {
  const response = await api.put(`/actions/${id}`, {
    status
  })

  return response.data
}

// Delete Action
export const deleteCorrectiveAction = async id => {
  const response = await api.delete(`/actions/${id}`)
  return response.data
}