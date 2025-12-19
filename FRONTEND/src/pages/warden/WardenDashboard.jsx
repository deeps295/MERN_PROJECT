import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const WardenDashboard = () => {
  const [complaints, setComplaints] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchComplaints()
  }, [])

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints')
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
    totalPending: complaints.filter(c => c.status === 'Pending').length,
    recentSubmissions: complaints.filter(c => {
      const today = new Date()
      const complaintDate = new Date(c.createdAt)
      return today.toDateString() === complaintDate.toDateString()
    }).length,
    categories: complaints.reduce((acc, complaint) => {
      acc[complaint.category] = (acc[complaint.category] || 0) + 1
      return acc
    }, {})
  }

  const recentComplaints = complaints
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)
    .map(complaint => ({
      id: complaint._id,
      title: complaint.title,
      student: complaint.student?.name || 'Unknown',
      time: new Date(complaint.createdAt).toLocaleString()
    }))

  return (
    <div>
      <nav className="navbar">
        <h1>Warden Dashboard</h1>
        <div className="nav-links">
          <Link to="/warden/manage-complaints">Manage Complaints</Link>
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>Warden Dashboard</h2>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>Total Pending</h3>
            <p style={{ fontSize: '2rem', color: '#ff9500' }}>{stats.totalPending}</p>
          </div>
          
          <div className="card">
            <h3>Recent Submissions</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{stats.recentSubmissions}</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="neon-container">
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Complaints by Category</h3>
            {Object.entries(stats.categories).map(([category, count]) => (
              <div key={category} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                padding: '0.5rem 0',
                borderBottom: '1px solid #333'
              }}>
                <span>{category}</span>
                <span style={{ color: '#00d4ff' }}>{count}</span>
              </div>
            ))}
          </div>

          <div className="neon-container">
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Recently Submitted Issues</h3>
            {recentComplaints.map(complaint => (
              <div key={complaint.id} style={{ 
                padding: '1rem 0',
                borderBottom: '1px solid #333'
              }}>
                <h4>{complaint.title}</h4>
                <p style={{ color: '#ccc' }}>By: {complaint.student}</p>
                <p style={{ color: '#00d4ff', fontSize: '0.9rem' }}>{complaint.time}</p>
              </div>
            ))}
          </div>
        </div>

        <div style={{ textAlign: 'center', marginTop: '2rem' }}>
          <Link to="/warden/manage-complaints">
            <button className="neon-button" style={{ fontSize: '1.2rem', padding: '15px 30px' }}>
              Manage All Complaints
            </button>
          </Link>
        </div>
      </div>
    </div>
  )
}

export default WardenDashboard