import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const StudentDashboard = () => {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComplaints()
  }, [])

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints/my-complaints')
      setComplaints(response.data)
    } catch (error) {
      console.error('Error fetching complaints:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    removeAuth()
    window.location.href = '/'
  }

  const stats = {
    total: complaints.length,
    resolved: complaints.filter(c => c.status === 'Resolved').length,
    pending: complaints.filter(c => c.status === 'Pending').length
  }

  return (
    <div className="page-container">
      <nav className="navbar">
        <h1>Student Dashboard</h1>
        <div className="nav-links">
          <Link to="/student/new-complaint">New Complaint</Link>
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div className="content-wrapper" style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>My Complaints Dashboard</h2>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>Total Complaints</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{stats.total}</p>
          </div>
          
          <div className="card">
            <h3>Resolved</h3>
            <p style={{ fontSize: '2rem', color: '#00ff00' }}>{stats.resolved}</p>
          </div>
          
          <div className="card">
            <h3>Pending</h3>
            <p style={{ fontSize: '2rem', color: '#ff9500' }}>{stats.pending}</p>
          </div>
        </div>

        <div className="neon-container" style={{ marginTop: '2rem' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Recent Complaints</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #00d4ff' }}>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Title</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
                </tr>
              </thead>
              <tbody>
                {complaints.map(complaint => (
                  <tr key={complaint._id} style={{ borderBottom: '1px solid #333' }}>
                    <td style={{ padding: '1rem' }}>{complaint._id?.slice(-6)}</td>
                    <td style={{ padding: '1rem' }}>{complaint.title}</td>
                    <td style={{ padding: '1rem' }}>
                      <span className={`status-${complaint.status.toLowerCase().replace(' ', '-')}`}>
                        {complaint.status}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>{new Date(complaint.createdAt).toLocaleDateString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/student/new-complaint">
            <button className="neon-button" style={{ fontSize: '1.2rem', padding: '15px 30px' }}>
              Submit New Complaint
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard