import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'

import TextInput from '../components/form/TextInput'
import TextArea from '../components/form/TextArea'
import SelectInput from '../components/form/SelectInput'
import CheckboxInput from '../components/form/CheckboxInput'

import {
  getQuestionById,
  updateQuestion
} from '../services/questionService'

const questionTypeOptions = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Text Area' },
  { value: 'number', label: 'Number' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'radio', label: 'Radio' }
]

const EditQuestionPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    questionText: '',
    fieldType: 'text',
    templateId: '',
    templateName: '',
    required: false,
    options: ''
  })

  useEffect(() => {
    if (id) {
      loadQuestion()
    }
  }, [id])

  const loadQuestion = async () => {
    try {
      setLoading(true)

      const response = await getQuestionById(id)

      console.log('QUESTION RESPONSE =>', response)

      const question =
        response?.data?.question ||
        response?.data?.data ||
        response?.data

      if (!question) {
        throw new Error('Question not found')
      }

      setFormData({
        questionText: question?.questionText || '',

        fieldType: question?.fieldType || 'text',

        templateId:
          question?.templateId ||
          question?.template?.id ||
          '',

        templateName:
          question?.template?.name ||
          '',

        required: question?.required || false,

        options: Array.isArray(question?.options)
          ? question.options.join(',')
          : ''
      })
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
          'Failed to load question'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleChange = e => {
    const { name, value, checked, type } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox'
        ? checked
        : value
    }))
  }

  const handleSubmit = async e => {
    e.preventDefault()

    try {
      setSubmitting(true)

      const payload = {
        questionText: formData.questionText.trim(),

        fieldType: formData.fieldType,

        templateId: Number(formData.templateId),

        required: formData.required,

        options:
          formData.fieldType === 'dropdown' ||
          formData.fieldType === 'radio'
            ? formData.options
                .split(',')
                .map(item => item.trim())
                .filter(Boolean)
            : []
      }

      console.log('UPDATE PAYLOAD =>', payload)

      await updateQuestion(id, payload)

      toast.success('Question updated successfully')

      navigate('/questions')
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
          'Failed to update question'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <h4>Loading Question...</h4>
      </div>
    )
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-header">
          <h3>Edit Question</h3>
        </div>

        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <TextInput
              label="Question Text"
              name="questionText"
              value={formData.questionText}
              onChange={handleChange}
              required
            />

            <TextInput
              label="Template Name"
              name="templateName"
              value={formData.templateName}
              disabled
            />

            <SelectInput
              label="Field Type"
              name="fieldType"
              value={formData.fieldType}
              onChange={handleChange}
              options={questionTypeOptions}
            />

            {(formData.fieldType === 'dropdown' ||
              formData.fieldType === 'radio') && (
              <TextArea
                label="Options"
                name="options"
                value={formData.options}
                onChange={handleChange}
                rows={3}
                placeholder="Yes,No,N/A"
              />
            )}

            <CheckboxInput
              label="Required"
              name="required"
              checked={formData.required}
              onChange={handleChange}
            />

            <div className="mt-4 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting
                  ? 'Updating...'
                  : 'Update Question'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/questions')}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditQuestionPage