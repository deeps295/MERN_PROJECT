import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../utils/api'
import { setAuth } from '../../utils/auth'

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({
    email: '',
    password: ''
  })
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const response = await api.post('/auth/login', credentials)
      const { token, user } = response.data
      
      if (user.role !== 'admin') {
        alert('Access denied. This portal is for administrators only.')
        return
      }
      
      setAuth(token, user)
      navigate('/admin/dashboard')
    } catch (error) {
      alert('Login failed: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const handleChange = (e) => {
    setCredentials({
      ...credentials,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Hostel Management System</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/register">Register</Link>
        </div>
      </nav>

      <div className="form-container">
        <div className="neon-container">
          <h2 style={{ textAlign: 'center', color: '#00d4ff', marginBottom: '2rem' }}>
            Admin Login
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={credentials.email}
                onChange={handleChange}
                className="neon-input"
                required
              />
            </div>

            <div className="form-group">
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={credentials.password}
                onChange={handleChange}
                className="neon-input"
                required
              />
            </div>

            <button type="submit" className="neon-button" style={{ width: '100%', marginTop: '1rem' }}>
              Login as Admin
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1rem' }}>
            Don't have an account? <Link to="/register" style={{ color: '#00d4ff' }}>Register here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default AdminLogin