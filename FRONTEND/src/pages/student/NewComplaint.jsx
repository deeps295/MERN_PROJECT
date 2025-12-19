import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const NewComplaint = () => {
  const [complaint, setComplaint] = useState({
    category: 'Plumbing',
    title: '',
    description: '',
    block: '',
    room: '',
    image: null
  })
  const navigate = useNavigate()

  const categories = ['Plumbing', 'Food', 'Electrical', 'Cleaning', 'Internet', 'Others']

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      const formData = new FormData()
      formData.append('title', complaint.title)
      formData.append('description', complaint.description)
      formData.append('category', complaint.category)
      formData.append('block', complaint.block)
      formData.append('room', complaint.room)
      if (complaint.image) {
        formData.append('image', complaint.image)
      }

      await api.post('/complaints', formData, {
        headers: {
          'Content-Type': 'multipart/form-data'
        }
      })
      
      alert('Complaint submitted successfully!')
      navigate('/student/dashboard')
    } catch (error) {
      alert('Error submitting complaint: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const handleLogout = () => {
    removeAuth()
    window.location.href = '/'
  }

  const handleChange = (e) => {
    if (e.target.name === 'image') {
      setComplaint({
        ...complaint,
        image: e.target.files[0]
      })
    } else {
      setComplaint({
        ...complaint,
        [e.target.name]: e.target.value
      })
    }
  }

  return (
    <div>
      <nav className="navbar">
        <h1>New Complaint</h1>
        <div className="nav-links">
          <Link to="/student/dashboard">Dashboard</Link>
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div className="form-container">
        <div className="neon-container">
          <h2 style={{ textAlign: 'center', color: '#00d4ff', marginBottom: '2rem' }}>
            Submit New Complaint
          </h2>
          
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Issue Category:</label>
              <select 
                name="category" 
                value={complaint.category} 
                onChange={handleChange}
                className="neon-input"
                required
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Title:</label>
              <input
                type="text"
                name="title"
                value={complaint.title}
                onChange={handleChange}
                className="neon-input"
                placeholder="Brief description of the issue"
                required
              />
            </div>

            <div className="form-group">
              <label>Description:</label>
              <textarea
                name="description"
                value={complaint.description}
                onChange={handleChange}
                className="neon-input"
                rows="4"
                placeholder="Detailed description of the issue"
                required
              />
            </div>

            <div className="form-group">
              <label>Hostel Block:</label>
              <input
                type="text"
                name="block"
                value={complaint.block}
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
                value={complaint.room}
                onChange={handleChange}
                className="neon-input"
                placeholder="e.g., 202-A"
                required
              />
            </div>

            <div className="form-group">
              <label>Upload Image (Optional):</label>
              <input
                type="file"
                name="image"
                onChange={handleChange}
                className="neon-input"
                accept="image/*"
              />
            </div>

            <button type="submit" className="neon-button" style={{ width: '100%', marginTop: '1rem' }}>
              Submit Complaint
            </button>
          </form>
        </div>
      </div>
    </div>
  )
}

export default NewComplaint