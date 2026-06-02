import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'

import TextInput from '../components/form/TextInput'
import TextArea from '../components/form/TextArea'
import SelectInput from '../components/form/SelectInput'

import { createAction } from '../services/correctiveActionService'

const priorityOptions = [
  { value: 'Low', label: 'Low' },
  { value: 'Medium', label: 'Medium' },
  { value: 'High', label: 'High' },
  { value: 'Critical', label: 'Critical' }
]

const statusOptions = [
  { value: 'Pending', label: 'Pending' },
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Completed', label: 'Completed' }
]

const CreateActionPage = () => {
  const navigate = useNavigate()

  const [submitting, setSubmitting] = useState(false)

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'Medium',
    status: 'Pending',
    dueDate: ''
  })

  const handleChange = e => {
    const { name, value } = e.target

    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async e => {
    e.preventDefault()

    if (!formData.title.trim()) {
      toast.error('Title is required')
      return
    }

    if (!formData.description.trim()) {
      toast.error('Description is required')
      return
    }

    try {
      setSubmitting(true)

      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        priority: formData.priority,
        status: formData.status,
        dueDate: formData.dueDate || null
      }

      console.log('CREATE ACTION PAYLOAD:', payload)

      await createAction(payload)

      toast.success('Corrective Action Created Successfully')

      navigate('/corrective-actions')
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
        error?.message ||
        'Failed to create corrective action'
      )
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="container-fluid py-4">
      <div className="mb-4">
        <h2>Create Corrective Action</h2>
        <p className="text-muted">
          Add a new corrective action
        </p>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <TextInput
              label="Title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              required
            />

            <TextArea
              label="Description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={5}
              required
            />

            <div className="row">
              <div className="col-md-6">
                <SelectInput
                  label="Priority"
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  options={priorityOptions}
                />
              </div>

              <div className="col-md-6">
                <SelectInput
                  label="Status"
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  options={statusOptions}
                />
              </div>
            </div>

            <div className="row mt-3">
              <div className="col-md-6">
                <TextInput
                  label="Due Date"
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="mt-4 d-flex gap-2">
              <button
                type="submit"
                className="btn btn-primary"
                disabled={submitting}
              >
                {submitting ? 'Saving...' : 'Create Action'}
              </button>

              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => navigate('/actions')}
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

export default CreateActionPage