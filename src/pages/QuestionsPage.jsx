import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import { FaPlus, FaEdit, FaTrash } from 'react-icons/fa'

import {
  getQuestionsByTemplate,
  deleteQuestion
} from '../services/questionService'

import { getTemplates } from '../services/templateService'

const QuestionsPage = () => {
  const [templates, setTemplates] = useState([])
  const [selectedTemplate, setSelectedTemplate] = useState('')
  const [questions, setQuestions] = useState([])
  const [loading, setLoading] = useState(false)
  const [deletingId, setDeletingId] = useState(null)

  useEffect(() => {
    fetchTemplates()
  }, [])

  const fetchTemplates = async () => {
    try {
      const response = await getTemplates()

      console.log('FULL TEMPLATE RESPONSE =>', response)

      let templateList = []

      if (Array.isArray(response)) {
        templateList = response
      } else if (Array.isArray(response?.data)) {
        templateList = response.data
      } else if (Array.isArray(response?.data?.data)) {
        templateList = response.data.data
      } else if (Array.isArray(response?.data?.templates)) {
        templateList = response.data.templates
      } else if (Array.isArray(response?.templates)) {
        templateList = response.templates
      }

      setTemplates(templateList)
    } catch (error) {
      console.error('Template Error:', error)
      toast.error('Failed to load templates')
      setTemplates([])
    }
  }

  const fetchQuestions = async templateId => {
    if (!templateId) {
      setQuestions([])
      return
    }

    try {
      setLoading(true)

      const response = await getQuestionsByTemplate(templateId)

      console.log('FULL QUESTIONS RESPONSE =>', response)

      let questionList = []

      if (Array.isArray(response)) {
        questionList = response
      } else if (Array.isArray(response?.data)) {
        questionList = response.data
      } else if (Array.isArray(response?.data?.data)) {
        questionList = response.data.data
      } else if (Array.isArray(response?.questions)) {
        questionList = response.questions
      } else if (Array.isArray(response?.data?.questions)) {
        questionList = response.data.questions
      }

      setQuestions(questionList)
    } catch (error) {
      console.error('Questions Error:', error)
      toast.error('Failed to load questions')
      setQuestions([])
    } finally {
      setLoading(false)
    }
  }

  const handleTemplateChange = e => {
    const templateId = e.target.value

    setSelectedTemplate(templateId)

    if (templateId) {
      fetchQuestions(templateId)
    } else {
      setQuestions([])
    }
  }

  const handleDelete = async id => {
    if (!window.confirm('Delete this question?')) return

    try {
      setDeletingId(id)

      await deleteQuestion(id)

      setQuestions(prev =>
        prev.filter(question => question.id !== id)
      )

      toast.success('Question deleted successfully')
    } catch (error) {
      console.error(error)

      toast.error(
        error?.response?.data?.message ||
          'Failed to delete question'
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="container-fluid py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2>Questions</h2>
          <p className="text-muted">
            Select Template to View Questions
          </p>
        </div>

        <Link
          to="/questions/create"
          className="btn btn-primary"
        >
          <FaPlus className="me-2" />
          Add Question
        </Link>
      </div>

      <div className="card shadow-sm mb-3">
        <div className="card-body">
          <label className="form-label">
            Select Template
          </label>

          <select
            className="form-select"
            value={selectedTemplate}
            onChange={handleTemplateChange}
          >
            <option value="">
              Select Template
            </option>

            {(templates || []).map(template => (
              <option
                key={template.id}
                value={template.id}
              >
                {template.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="card shadow-sm">
        <div className="card-body">
          {loading ? (
            <h5>Loading...</h5>
          ) : questions.length === 0 ? (
            <h5>No Questions Found</h5>
          ) : (
            <table className="table table-bordered table-hover">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Question</th>
                  <th>Type</th>
                  <th>Required</th>
                  <th width="150">Actions</th>
                </tr>
              </thead>

              <tbody>
                {(questions || []).map(question => (
                  <tr key={question.id}>
                    <td>{question.id}</td>

                    <td>
                      {question.questionText}
                    </td>

                    <td>
                      {question.fieldType}
                    </td>

                    <td>
                      {question.required
                        ? 'Yes'
                        : 'No'}
                    </td>

                    <td>
                      <Link
                        to={`/questions/edit/${question.id}`}
                        className="btn btn-warning btn-sm me-2"
                      >
                        <FaEdit />
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          handleDelete(question.id)
                        }
                        disabled={
                          deletingId === question.id
                        }
                      >
                        <FaTrash />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  )
}

export default QuestionsPage