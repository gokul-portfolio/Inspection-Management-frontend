import { useEffect, useState, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import {
  FaPlus,
  FaEye,
  FaEdit,
  FaTrash,
  FaSearch
} from 'react-icons/fa'

import {
  getTemplates,
  deleteTemplate
} from '../services/templateService'

const TemplatesPage = () => {
  const [templates, setTemplates] = useState([])
  const [loading, setLoading] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [limit] = useState(10)
  const [totalPages, setTotalPages] =
    useState(1)

  const fetchTemplates = useCallback(
    async () => {
      try {
        setLoading(true)

        const response =
          await getTemplates({
            page,
            limit,
            search
          })

        const data =
          response?.data?.templates ||
          response?.data?.data ||
          response?.data ||
          []

        setTemplates(
          Array.isArray(data)
            ? data
            : []
        )

        setTotalPages(
          response?.data?.totalPages ||
            response?.totalPages ||
            1
        )
      } catch (error) {
        console.error(error)

        toast.error(
          'Failed to load templates'
        )
      } finally {
        setLoading(false)
      }
    },
    [page, limit, search]
  )

  useEffect(() => {
    fetchTemplates()
  }, [fetchTemplates])

  const handleDelete = async id => {
  console.log('DELETE ID =>', id)

  const confirmed = window.confirm(
    'Are you sure you want to delete this template?'
  )

  if (!confirmed) return

  try {
    setDeletingId(id)

    const response = await deleteTemplate(id)

    console.log('DELETE RESPONSE =>', response)

    toast.success('Template deleted successfully')

    setTemplates(prev =>
      prev.filter(
        item =>
          (item.id || item._id) !== id
      )
    )
  } catch (error) {
    console.error('DELETE ERROR =>', error)

    toast.error(
      error?.response?.data?.message ||
        'Failed to delete template'
    )
  } finally {
    setDeletingId(null)
  }
}

  const handleSearch = e => {
    e.preventDefault()
    setPage(1)
    fetchTemplates()
  }

  return (
    <div className="container-fluid   templates-page py-4">

      <div className="d-flex justify-content-between align-items-center mb-4">

        <div>
          <h2>Template Management</h2>
          <p className="text-muted">
            Manage audit templates
          </p>
        </div>

        <Link
          to="/templates/create"
          className="btn btn-primary"
        >
          <FaPlus className="me-2" />
          New Template
        </Link>

      </div>

     

      {loading ? (
        <div className="card p-4">
          Loading Templates...
        </div>
      ) : templates.length === 0 ? (
        <div className="card p-4">
          No Templates Found
        </div>
      ) : (
        <div className="card shadow-sm">

          <div className="table-responsive">

            <table className="table table-hover align-middle mb-0">

              <thead>
                <tr>
                  <th>Name</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th width="180">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody>

                {templates.map(
                  template => {
                    const id =
                      template.id ||
                      template._id

                    return (
                      <tr key={id}>

                        <td>
                          <strong>
                            {
                              template.name
                            }
                          </strong>
                        </td>

                        <td>
                          {template.description ||
                            '-'}
                        </td>

                        <td>
                          <span
                            className={`badge ${
                              template.status ===
                              'inactive'
                                ? 'bg-danger'
                                : 'bg-success'
                            }`}
                          >
                            {template.status ||
                              'Active'}
                          </span>
                        </td>

                        <td>
                          {template.createdAt
                            ? new Date(
                                template.createdAt
                              ).toLocaleDateString()
                            : '-'}
                        </td>

                        <td>

                         
                          <Link
                            to={`/templates/edit/${id}`}
                            className="btn btn-warning btn-sm me-2"
                          >
                            <FaEdit />
                          </Link>

                          <button
                            className="btn btn-danger btn-sm"
                            disabled={
                              deletingId ===
                              id
                            }
                            onClick={() =>
                              handleDelete(
                                id
                              )
                            }
                          >
                            <FaTrash />
                          </button>

                        </td>

                      </tr>
                    )
                  }
                )}

              </tbody>

            </table>

          </div>

        </div>
      )}

      {totalPages > 1 && (
        <nav className="mt-4">

          <ul className="pagination justify-content-center">

            {[...Array(totalPages)].map(
              (_, index) => (
                <li
                  key={index}
                  className={`page-item ${
                    page ===
                    index + 1
                      ? 'active'
                      : ''
                  }`}
                >
                  <button
                    className="page-link"
                    onClick={() =>
                      setPage(
                        index + 1
                      )
                    }
                  >
                    {index + 1}
                  </button>
                </li>
              )
            )}

          </ul>

        </nav>
      )}

    </div>
  )
}

export default TemplatesPage