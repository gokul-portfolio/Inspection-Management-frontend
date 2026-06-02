import api from '../api/api'

// Get All Corrective Actions
export const getCorrectiveActions = async () => {
  const response = await api.get('/corrective-actions')
  return response.data
}

// Get Single Corrective Action
export const getCorrectiveActionById = async id => {
  const response = await api.get(
    `/corrective-actions/${id}`
  )
  return response.data
}

// Create Corrective Action
export const createAction = async data => {
  const response = await api.post(
    '/corrective-actions',
    data
  )
  return response.data
}

// Update Full Corrective Action
export const updateCorrectiveAction = async (
  id,
  data
) => {
  const response = await api.put(
    `/corrective-actions/${id}`,
    data
  )
  return response.data
}

// Update Only Status
export const updateCorrectiveActionStatus =
  async (id, status) => {
    const response = await api.put(
      `/corrective-actions/${id}`,
      {
        status
      }
    )

    return response.data
  }

// Delete Corrective Action
export const deleteCorrectiveAction = async id => {
  const response = await api.delete(
    `/corrective-actions/${id}`
  )

  return response.data
}