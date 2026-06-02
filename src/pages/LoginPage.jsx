import React, { useState, useEffect } from 'react'
import { FaEnvelope, FaLock } from 'react-icons/fa'
import { useAuth } from '../context/useAuth'
import { useNavigate } from 'react-router-dom'

const words = ['Inspections', 'Audits', 'Compliance']

const LoginPage = () => {
  const [wordIndex, setWordIndex] = useState(0)
  const [text, setText] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)

  const [form, setForm] = useState({
    email: '',
    password: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const { loginUser, user } = useAuth()
  const navigate = useNavigate()

  // Typing Animation - Clean and smooth implementation without overlapping timeouts
  useEffect(() => {
    let timer

    const currentWord = words[wordIndex]

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(prev => prev.substring(0, prev.length - 1))
      }, 50)
    } else {
      timer = setTimeout(() => {
        setText(prev => currentWord.substring(0, prev.length + 1))
      }, 100)
    }

    if (!isDeleting && text === currentWord) {
      clearTimeout(timer)
      timer = setTimeout(() => {
        setIsDeleting(true)
      }, 1000)
    }

    if (isDeleting && text === '') {
      setIsDeleting(false)
      setWordIndex(prev => (prev + 1) % words.length)
    }

    return () => clearTimeout(timer)
  }, [text, isDeleting, wordIndex])

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleChange = e => {
    setForm(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleLogin = async e => {
    e.preventDefault()

    setError('')

    if (!form.email.trim()) {
      return setError('Email is required')
    }

    if (!form.password.trim()) {
      return setError('Password is required')
    }

    try {
      setLoading(true)

      await loginUser({
        email: form.email,
        password: form.password
      })

      navigate('/dashboard')
    } catch (err) {
      setError(
        err?.message ||
          'Invalid email or password'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="login-wrapper">
      <div className="login-card">

        {/* LEFT SIDE */}
        <div className="login-left">
          <div className="login-left-overlay">
            <h1 className="login-head">
              Audit & Inspect.
            </h1>

            <h2 className="login-typer">
              Manage <span className="type-text">{text}</span>.
            </h2>

            <p>Seamless compliance. Smarter insights.</p>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="login-right">
          <h1 className="text-center">
            Welcome Back!
          </h1>

          <p className="text-center">
            Login to continue to Audit & Inspection Management
          </p>

          {error && (
            <div className="error-text">
              {error}
            </div>
          )}

          <form
            className="login-form"
            onSubmit={handleLogin}
          >
            <div className="form-group">
              <label>Email</label>

              <div className="input-wrapper">
                <FaEnvelope className="input-icon" />

                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                />
              </div>
            </div>

            <div className="form-group">
              <label>Password</label>

              <div className="input-wrapper">
                <FaLock className="input-icon" />

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={form.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                />
              </div>
            </div>

            <div className="form-row">
              <span className="forgot-password">
                Forgot Password?
              </span>
            </div>

            <button
              type="submit"
              className="btn-login"
              disabled={loading}
            >
              {loading ? 'Logging In...' : 'Login'}
            </button>

            <div className="login-footer-note">
              <p>
                This app is for authorized Audit & Inspection Management users only.
                Please login using your credentials.
              </p>
            </div>
          </form>
        </div>

      </div>
    </div>
  )
}

export default LoginPage