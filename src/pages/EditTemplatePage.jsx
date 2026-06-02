import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  FaClipboardList,
  FaFileAlt,
  FaSave,
  FaArrowLeft
} from 'react-icons/fa'

import {
  getTemplateById,
  updateTemplate
} from '../services/templateService'

const EditTemplatePage = () => {
  const { id } = useParams()
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    description: ''
  })

  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (id) {
      fetchTemplate()
    }
  }, [id])

  const fetchTemplate = async () => {
    try {
      setLoading(true)

      const response = await getTemplateById(id)

      console.log('Template Response:', response)

      const template =
        response?.data?.data ||
        response?.data?.template ||
        response?.data ||
        response

      setFormData({
        name: template?.name || '',
        description: template?.description || ''
      })
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
          'Failed to load template'
      )

      navigate('/templates')
    } finally {
      setLoading(false)
    }
  }

  const handleChange = e => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const validateForm = () => {
    if (!formData.name.trim()) {
      toast.error('Template name is required')
      return false
    }

    if (formData.name.trim().length < 3) {
      toast.error(
        'Template name must be at least 3 characters'
      )
      return false
    }

    if (
      formData.description &&
      formData.description.length > 500
    ) {
      toast.error(
        'Description cannot exceed 500 characters'
      )
      return false
    }

    return true
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!validateForm()) return

    try {
      setSubmitting(true)

      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim()
      }

      await updateTemplate(id, payload)

      toast.success('Template updated successfully')

      navigate('/templates')
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
          'Failed to update template'
      )
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className='container-fluid py-4'>
        <div className='text-center'>
          <h5>Loading Template...</h5>
        </div>
      </div>
    )
  }

  return (
    <div className='container-fluid py-4 create-template-page'>
      <div className='d-flex align-items-center gap-3 mb-4'>
        <div>
          <h2 className='mb-1'>Edit Template</h2>

          <p className='text-muted mb-0'>
            Update template details
          </p>
        </div>
      </div>

      <div className='card shadow-sm border-0 create-template-card'>
        <div className='card-header bg-white'>
          <h5 className='mb-0'>Template Information</h5>
        </div>

        <div className='card-body'>
          <form onSubmit={handleSubmit}>
            <div className='mb-3'>
              <label className='form-label'>
                Template Name *
              </label>

              <div className='input-group'>
                <span className='input-group-text'>
                  <FaClipboardList />
                </span>

                <input
                  type='text'
                  name='name'
                  className='form-control'
                  placeholder='Enter template name'
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className='mb-3'>
              <label className='form-label'>
                Description
              </label>

              <div className='input-group'>
                <span className='input-group-text'>
                  <FaFileAlt />
                </span>

                <textarea
                  rows='5'
                  name='description'
                  className='form-control'
                  placeholder='Enter template description'
                  value={formData.description}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className='d-flex justify-content-end gap-2'>
              <button
                type='button'
                className='btn btn-secondary'
                onClick={() => navigate('/templates')}
              >
                <FaArrowLeft className='me-2' />
                Cancel
              </button>

              <button
                type='submit'
                className='btn btn-primary'
                disabled={submitting}
              >
                <FaSave className='me-2' />

                {submitting
                  ? 'Updating...'
                  : 'Update Template'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default EditTemplatePage
