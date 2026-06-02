import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import { createQuestion } from '../services/questionService'
import { getTemplates } from '../services/templateService'

const fieldTypes = [
  { value: 'text', label: 'Text' },
  { value: 'textarea', label: 'Textarea' },
  { value: 'number', label: 'Number' },
  { value: 'dropdown', label: 'Dropdown' },
  { value: 'checkbox', label: 'Checkbox' },
  { value: 'radio', label: 'Radio' }
]

const CreateQuestionPage = () => {
  const navigate = useNavigate()

  const [templates, setTemplates] = useState([])
  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    questionText: '',
    fieldType: 'text',
    templateId: '',
    required: false,
    options: ''
  })

  useEffect(() => {
    loadTemplates()
  }, [])

  const loadTemplates = async () => {
    try {
      const response = await getTemplates()

      const data =
        response?.data?.templates ||
        response?.data?.data ||
        response?.data ||
        []

      setTemplates(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error(error)
      toast.error('Failed to load templates')
    }
  }

  const handleChange = e => {
    const { name, value, checked, type } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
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
          formData.fieldType === 'dropdown' || formData.fieldType === 'radio'
            ? formData.options
                .split(',')
                .map(item => item.trim())
                .filter(Boolean)
            : []
      }

      console.log('Payload =>', payload)

      await createQuestion(payload)

      toast.success('Question created successfully')

      navigate('/questions')
    } catch (error) {
      console.error(error)

      toast.error(error?.response?.data?.message || 'Failed to create question')
    } finally {
      setSubmitting(false)
    }
  }
  return (
    <div className='container-fluid py-4'>
      <div className='mb-4'>
        <h2>Create Question</h2>
        <p className='text-muted'>Add Question To Template</p>
      </div>

      <div className='card shadow-sm'>
        <div className='card-body'>
          <form onSubmit={handleSubmit}>
            <div className='mb-3'>
              <label className='form-label'>Template *</label>

              <select
                className='form-control'
                name='templateId'
                value={formData.templateId}
                onChange={handleChange}
                required
              >
                <option value=''>Select Template</option>

                {templates.map(template => (
                  <option key={template.id} value={template.id}>
                    {template.name}
                  </option>
                ))}
              </select>
            </div>

            <div className='mb-3'>
              <label className='form-label'>Question Text *</label>

              <textarea
                rows='3'
                className='form-control'
                name='questionText'
                value={formData.questionText}
                onChange={handleChange}
                required
              />
            </div>

            <div className='mb-3'>
              <label className='form-label'>Field Type *</label>

              <select
                className='form-control'
                name='fieldType'
                value={formData.fieldType}
                onChange={handleChange}
              >
                {fieldTypes.map(item => (
                  <option key={item.value} value={item.value}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>

            {(formData.fieldType === 'dropdown' ||
              formData.fieldType === 'radio') && (
              <div className='mb-3'>
                <label className='form-label'>Options</label>

                <textarea
                  rows='3'
                  className='form-control'
                  name='options'
                  value={formData.options}
                  onChange={handleChange}
                  placeholder='Yes,No,N/A'
                />
              </div>
            )}

            <div className='form-check mb-3'>
              <input
                type='checkbox'
                className='form-check-input'
                name='required'
                checked={formData.required}
                onChange={handleChange}
              />

              <label className='form-check-label'>Required</label>
            </div>

            <button
              type='submit'
              className='btn btn-primary'
              disabled={submitting}
            >
              {submitting ? 'Saving...' : 'Create Question'}
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default CreateQuestionPage
