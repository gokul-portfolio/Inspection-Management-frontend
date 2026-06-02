import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'

import { FaPlus, FaTrash } from 'react-icons/fa'

import {
  getCorrectiveActions,
  updateCorrectiveActionStatus,
  deleteCorrectiveAction
} from '../services/correctiveActionService'

const CorrectiveActionsPage = () => {
  const [actions, setActions] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchActions()
  }, [])

  const fetchActions = async () => {
    try {
      setLoading(true)

      const response = await getCorrectiveActions()

      const data =
        response?.data?.actions ||
        response?.data?.data?.actions ||
        response?.data?.data ||
        response?.actions ||
        response ||
        []

      setActions(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error(error)
      toast.error('Failed to load actions')
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id, status) => {
    try {
      await updateCorrectiveActionStatus(id, status)

      setActions(prev =>
        prev.map(action => (action.id === id ? { ...action, status } : action))
      )

      toast.success('Status updated successfully')
    } catch (error) {
      console.error(error)
      toast.error('Failed to update status')
    }
  }
  const handleDelete = async id => {
  const confirmDelete = window.confirm(
    'Are you sure you want to delete this action?'
  )

  if (!confirmDelete) return

  try {
    await deleteCorrectiveAction(id)

    setActions(prev =>
      prev.filter(action => action.id !== id)
    )

    toast.success('Action deleted successfully')
  } catch (error) {
    console.error(error)
    toast.error('Failed to delete action')
  }
}

  const getBadgeClass = status => {
    switch (status?.toLowerCase()) {
      case 'completed':
        return 'bg-success'
      case 'in progress':
        return 'bg-warning text-dark'
      case 'pending':
        return 'bg-danger'
      default:
        return 'bg-secondary'
    }
  }

  if (loading) {
    return (
      <div className='container py-5 text-center'>
        <h4>Loading Actions...</h4>
      </div>
    )
  }

  return (
    <div className='container-fluid py-4'>
      <div className='d-flex justify-content-between align-items-center mb-4'>
        <div>
          <h2>Corrective Actions</h2>
          <p className='text-muted'>Manage and Track Corrective Actions</p>
        </div>

        <Link to='/corrective-actions/create' className='btn btn-primary'>
          <FaPlus className='me-2' />
          Create Action
        </Link>
      </div>

   <div className="row g-4">
  {actions.length > 0 ? (
    actions.map(action => (
      <div
        key={action.id}
        className="col-xl-4 col-lg-6 col-md-6"
      >
        <div
          className="card border-0 shadow-sm h-100"
          style={{
            borderRadius: '16px',
            transition: '0.3s'
          }}
        >
          <div className="card-body p-4">
            <div className="d-flex justify-content-between align-items-start mb-3">
              <h5 className="fw-bold text-dark mb-0">
                {action.title}
              </h5>

              <div className="d-flex gap-2 align-items-center">
                <span
                  className={`badge px-3 py-2 ${getBadgeClass(
                    action.status
                  )}`}
                >
                  {action.status}
                </span>

               <button
  type="button"
  className="btn btn-sm btn-danger rounded-circle"
  onClick={() => handleDelete(action.id)}
  title="Delete Action"
>
  <FaTrash size={12} />
</button>
              </div>
            </div>

            <p
              className="text-muted"
              style={{
                minHeight: '70px'
              }}
            >
              {action.description}
            </p>

            <div className="bg-light rounded p-3 mb-3">
              <div className="d-flex justify-content-between mb-2">
                <span className="text-secondary">
                  Priority
                </span>

                <span className="fw-bold text-primary">
                  {action.priority}
                </span>
              </div>

              <div className="d-flex justify-content-between">
                <span className="text-secondary">
                  Due Date
                </span>

                <span className="fw-semibold">
                  {action.dueDate
                    ? new Date(
                        action.dueDate
                      ).toLocaleDateString()
                    : 'N/A'}
                </span>
              </div>
            </div>

            <div>
              <label className="form-label fw-semibold">
                Update Status
              </label>

              <select
                className="form-select"
                value={action.status}
                onChange={e =>
                  updateStatus(
                    action.id,
                    e.target.value
                  )
                }
              >
                <option value="Pending">
                  Pending
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Completed">
                  Completed
                </option>
              </select>
            </div>
          </div>

          <div className="card-footer bg-white border-0">
            <div className="d-flex justify-content-between align-items-center">
              <small className="text-muted">
                Action ID #{action.id}
              </small>

              <small className="text-secondary">
                {action.createdAt
                  ? new Date(
                      action.createdAt
                    ).toLocaleDateString()
                  : ''}
              </small>
            </div>
          </div>
        </div>
      </div>
    ))
  ) : (
    <div className="col-12">
      <div className="alert alert-info text-center">
        No Corrective Actions Found
      </div>
    </div>
  )}
</div>
    </div>
  )
}

export default CorrectiveActionsPage
