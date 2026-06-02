import { useEffect, useState } from 'react'
import { loginAPI } from '../api/auth.api'
import { AuthContext } from './authContextObject'

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      const token = localStorage.getItem('token')
      const userData = localStorage.getItem('user')

      if (
        token &&
        userData &&
        userData !== 'undefined' &&
        userData !== 'null'
      ) {
        setUser(JSON.parse(userData))
      }
    } catch (error) {
      console.error('Auth Restore Error:', error)

      localStorage.removeItem('token')
      localStorage.removeItem('user')

      setUser(null)
    } finally {
      setLoading(false)
    }
  }, [])

  const loginUser = async formData => {
    try {
      const response = await loginAPI(formData)

      const token = response?.data?.token
      const user = response?.data?.user

      if (!token) {
        throw new Error('Token not received')
      }

      localStorage.setItem('token', token)
      localStorage.setItem('user', JSON.stringify(user))

      setUser(user)

      return {
        token,
        user
      }
    } catch (error) {
      throw new Error(
        error?.response?.data?.message ||
        error?.message ||
        'Login Failed'
      )
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('user')
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        loginUser,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}