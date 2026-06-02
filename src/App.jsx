import { Routes, Route } from 'react-router-dom'
import { Suspense, lazy } from 'react'
import { ToastContainer } from 'react-toastify'

/* Layouts */
import BaseLayout from './components/layout/BaseLayout'
import ProtectedLayout from './components/layout/ProtectedLayout'

/* Pages */
const LoginPage = lazy(() => import('./pages/LoginPage'))
const DashboardPage = lazy(() => import('./pages/DashboardPage'))
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'))
const CreateTemplatePage = lazy(() => import('./pages/CreateTemplatePage'))
const EditTemplatePage = lazy(() => import('./pages/EditTemplatePage'))
const QuestionsPage = lazy(() => import('./pages/QuestionsPage'))
const CreateQuestionPage = lazy(() => import('./pages/CreateQuestionPage'))
const EditQuestionPage = lazy(() => import('./pages/EditQuestionPage'))
const CorrectiveActionsPage = lazy(() =>
  import('./pages/CorrectiveActionsPage')
)
const CreateActionPage = lazy(() => import('./pages/CreateActionPage'))
const EditActionPage = lazy(() => import('./pages/EditActionPage'))

const PageNotFound = lazy(() => import('./pages/PageNotFound'))

function App () {
  return (
    <>
      <ToastContainer position='top-right' theme='colored' />
      <Suspense fallback={<div className='loader'>Loading...</div>}>
        <Routes>
          {/* Public Routes */}
          <Route path='/' element={<LoginPage />} />
          <Route path='/login' element={<LoginPage />} />

          {/* Protected Routes */}
          <Route element={<ProtectedLayout />}>
            <Route element={<BaseLayout />}>
              <Route path='/dashboard' element={<DashboardPage />} />

              <Route path='/templates' element={<TemplatesPage />} />
              <Route
                path='/templates/create'
                element={<CreateTemplatePage />}
              />
              <Route
                path='/templates/edit/:id'
                element={<EditTemplatePage />}
              />

              <Route path='/questions' element={<QuestionsPage />} />
              <Route
                path='/questions/create'
                element={<CreateQuestionPage />}
              />
              <Route
                path='/questions/edit/:id'
                element={<EditQuestionPage />}
              />
              <Route
                path='/templates/:templateId/questions'
                element={<QuestionsPage />}
              />

              <Route
                path='/corrective-actions'
                element={<CorrectiveActionsPage />}
              />
              <Route
                path='/corrective-actions/create'
                element={<CreateActionPage />}
              />
              <Route
                path='/corrective-actions/edit/:id'
                element={<EditActionPage />}
              />
            </Route>
          </Route>

          {/* 404 */}
          <Route path='*' element={<PageNotFound />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
