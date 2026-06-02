
import api from '../api/api'

export const getQuestions = async () => {
  const response = await api.get('/questions')
  return response.data
}

export const getQuestionsByTemplate = async templateId => {
  const response = await api.get(
    `/questions/template/${templateId}`
  )

  return response.data
}

export const getQuestionById = async id => {
  const response = await api.get(
    `/questions/${id}`
  )

  return response.data
}

export const createQuestion = async payload => {
  const response = await api.post(
    '/questions',
    payload
  )

  return response.data
}

export const updateQuestion = async (
  id,
  payload
) => {
  const response = await api.put(
    `/questions/${id}`,
    payload
  )

  return response.data
}

export const deleteQuestion = async id => {
  const response = await api.delete(
    `/questions/${id}`
  )

  return response.data
}
