import { useEffect, useState } from 'react'
import { getDashboardMetrics } from '../api/dashboardService'
import { useNavigate } from 'react-router-dom'

import {
  FaClipboardList,
  FaQuestionCircle,
  FaTasks,
  FaExclamationCircle,
  FaCheckCircle,
  FaChartLine,
  FaBolt
} from 'react-icons/fa'

import Chart from 'react-apexcharts'


const DashboardPage = () => {
  const navigate = useNavigate()

  const [metrics, setMetrics] = useState({
    totalTemplates: 0,
    totalQuestions: 0,
    totalActions: 0,
    openActions: 0,
    completedActions: 0
  })

  

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadDashboard()
  }, [])

  const loadDashboard = async () => {
    try {
      setLoading(true)

      const response = await getDashboardMetrics()

      const data = response?.data?.data || response?.data || {}

      setMetrics({
        totalTemplates: data.totalTemplates || 0,
        totalQuestions: data.totalQuestions || 0,
        totalActions: data.totalActions || 0,
        openActions: data.openActions || 0,
        completedActions: data.completedActions || 0
      })
    } catch (err) {
      console.log(err)
    } finally {
      setLoading(false)
    }
  }

  const completionPercentage =
    metrics.totalActions > 0
      ? Math.round((metrics.completedActions / metrics.totalActions) * 100)
      : 0

  const cards = [
    {
      title: 'Templates',
      value: metrics.totalTemplates,
      icon: <FaClipboardList />,
      path: '/templates',
      gradient: 'blue-card'
    },
    {
      title: 'Questions',
      value: metrics.totalQuestions,
      icon: <FaQuestionCircle />,
      path: '/questions',
      gradient: 'green-card'
    },
    {
      title: 'Actions',
      value: metrics.totalActions,
      icon: <FaTasks />,
      path: '/actions',
      gradient: 'orange-card'
    },
    {
      title: 'Open Actions',
      value: metrics.openActions,
      icon: <FaExclamationCircle />,
      path: '/actions',
      gradient: 'purple-card'
    },
    {
      title: 'Completed',
      value: metrics.completedActions,
      icon: <FaCheckCircle />,
      path: '/actions',
      gradient: 'pink-card'
    }
  ]

  if (loading) {
    return (
      <div className='dashboard-loader'>
        <div className='loader-circle'></div>
        <h5>Loading Dashboard...</h5>
      </div>
    )
  }

  return (
    <div className='dashboard-container'>
      {/* <div className='hero-banner'>
        <div>
          <h1>👋 Welcome Back</h1>
          <p>Audit & Inspection Management System</p>
        </div>

        <FaChartLine size={70} className='hero-icon' />
      </div> */}

      <div className='row g-4 mt-1'>
        {cards.map(card => (
          <div key={card.title} className='col-md-6 col-xl-4'>
            <div
              className={`stat-card ${card.gradient}`}
              onClick={() => navigate(card.path)}
            >
              <div className='stat-icon'>{card.icon}</div>

              <div>
                <h6>{card.title}</h6>
                <h2>{card.value}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className='progress-card mt-4'>
        <div className='d-flex justify-content-between'>
          <h5>Action Progress</h5>
          <h4>{completionPercentage}%</h4>
        </div>

        <div className='custom-progress'>
          <div
            className='custom-progress-fill'
            style={{
              width: `${completionPercentage}%`
            }}
          ></div>
        </div>

        <p>
          {metrics.completedActions} Completed /{metrics.totalActions} Total
          Actions
        </p>
      </div>

      <div className='quick-actions mt-4'>
        <h5>
          <FaBolt /> Quick Actions
        </h5>

        <div className='action-buttons'>
          <button
            className='action-btn primary'
            onClick={() => navigate('/templates/create')}
          >
            Create Template
          </button>

          <button
            className='action-btn success'
            onClick={() => navigate('/questions/create')}
          >
            Add Question
          </button>

          <button
            className='action-btn warning'
            onClick={() => navigate('/corrective-actions/create')}
          >
            Create Action
          </button>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
