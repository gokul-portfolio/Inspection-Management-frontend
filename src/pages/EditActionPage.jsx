import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import TextInput from '../components/form/TextInput'
import TextArea from '../components/form/TextArea'
import SelectInput from '../components/form/SelectInput'
import { getActionById, updateAction } from '../services/correctiveActionService'

const priorityOptions = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' }
]

const statusOptions = [
  { value: 'open', label: 'Open' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
  { value: 'closed', label: 'Closed' }
]

const EditActionPage = () => {
  const { id } = useParams()
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    assignedUser: '',
    status: 'open'
  })
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    const loadAction = async () => {
      setLoading(true)
      try {
        const response = await getActionById(id)
        const action = response?.data || response?.action || response

        setFormData({
          title: action.title || '',
          description: action.description || '',
          priority: action.priority || 'medium',
          dueDate: action.dueDate?.split('T')[0] || action.due_date || '',
          assignedUser: action.assignedUser || action.assignedTo || '',
          status: action.status || 'open'
        })
      } catch (error) {
        toast.error(error?.message || 'Unable to load action')
      } finally {
        setLoading(false)
      }
    }

    if (id) {
      loadAction()
    }
  }, [id])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    setSubmitting(true)

    try {
      await updateAction(id, formData)
      toast.success('Action updated successfully')
      navigate('/corrective-actions')
    } catch (error) {
      toast.error(error?.message || 'Unable to update action')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return <div className="page-section">Loading action details...</div>
  }

  return (
    <div className="page-section">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Edit Corrective Action</h2>
          <p className="text-muted">Update the action item and change status if needed.</p>
        </div>
      </div>

      <div className="card p-4 shadow-sm">
        <form onSubmit={handleSubmit}>
          <TextInput
            label="Action Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter action title"
            required
          />

          <TextArea
            label="Description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe the corrective action"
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
                required
              />
            </div>
            <div className="col-md-6">
              <SelectInput
                label="Status"
                name="status"
                value={formData.status}
                onChange={handleChange}
                options={statusOptions}
                required
              />
            </div>
          </div>

          <div className="row">
            <div className="col-md-6">
              <TextInput
                label="Assigned User"
                name="assignedUser"
                value={formData.assignedUser}
                onChange={handleChange}
                placeholder="Enter assignee name or email"
              />
            </div>
            <div className="col-md-6">
              <TextInput
                label="Due Date"
                name="dueDate"
                type="date"
                value={formData.dueDate}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="d-flex justify-content-end mt-4">
            <button type="submit" className="btn btn-primary" disabled={submitting}>
              {submitting ? 'Updating...' : 'Update Action'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default EditActionPage
