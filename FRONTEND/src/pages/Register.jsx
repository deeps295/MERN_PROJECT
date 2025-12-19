import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../utils/api'

const Register = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'student',
    rollNo: '',
    block: '',
    room: '',
    department: ''
  })

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.post('/auth/register', formData)
      alert('Registration successful! Please login.')
      navigate('/student/login')
    } catch (error) {
      alert('Registration failed: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Hostel Management System</h1>
        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/student/login">Login</Link>
        </div>
      </nav>

      <div className="form-container">
        <div className="neon-container">
          <h2 style={{ textAlign: 'center', color: '#00d4ff', marginBottom: '2rem' }}>
            Register New User
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Select Role:</label>
              <select 
                name="role" 
                value={formData.role} 
                onChange={handleChange}
                className="neon-input"
              >
                <option value="student">Student</option>
                <option value="warden">Warden</option>
                <option value="technician">Technician</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="neon-input"
                required
              />
            </div>

            <div className="form-group">
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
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
                value={formData.password}
                onChange={handleChange}
                className="neon-input"
                required
              />
            </div>

            {formData.role === 'student' && (
              <>
                <div className="form-group">
                  <label>Roll Number:</label>
                  <input
                    type="text"
                    name="rollNo"
                    value={formData.rollNo}
                    onChange={handleChange}
                    className="neon-input"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Hostel Block:</label>
                  <input
                    type="text"
                    name="block"
                    value={formData.block}
                    onChange={handleChange}
                    className="neon-input"
                    placeholder="e.g., C-Hostel"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Room Number:</label>
                  <input
                    type="text"
                    name="room"
                    value={formData.room}
                    onChange={handleChange}
                    className="neon-input"
                    placeholder="e.g., 202-A"
                    required
                  />
                </div>
              </>
            )}

            {(formData.role === 'warden' || formData.role === 'technician') && (
              <div className="form-group">
                <label>Department:</label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleChange}
                  className="neon-input"
                  required
                />
              </div>
            )}

            <button type="submit" className="neon-button" style={{ width: '100%', marginTop: '1rem' }}>
              Register
            </button>
          </form>

          <p style={{ textAlign: 'center', marginTop: '1rem' }}>
            Already have an account? <Link to="/student/login" style={{ color: '#00d4ff' }}>Login here</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default Register