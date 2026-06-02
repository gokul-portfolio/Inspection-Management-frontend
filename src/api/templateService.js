import api from '../api/axios'

export const getTemplates = async (
params = {}
) => {
const response = await api.get(
'/templates',
{
params
}
)

return response.data
}


export const getTemplateById = async id => {
const response = await api.get(
`/templates/${id}`
)

return response.data
}


export const createTemplate = async payload => {
const response = await api.post(
'/templates',
payload
)

return response.data
}


export const updateTemplate = async (
id,
payload
) => {
const response = await api.put(
`/templates/${id}`,
payload
)

return response.data
}


export const deleteTemplate = async id => {
const response = await api.delete(
`/templates/${id}`
)

return response.data
}
