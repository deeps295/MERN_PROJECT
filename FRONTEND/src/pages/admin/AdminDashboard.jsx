import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const AdminDashboard = () => {
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalComplaints: 0,
    activeCategories: 0,
    resolvedToday: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const [usersRes, complaintsRes, categoriesRes] = await Promise.all([
        api.get('/users'),
        api.get('/complaints'),
        api.get('/categories/all')
      ])
      
      const complaints = complaintsRes.data
      const today = new Date().toDateString()
      
      setStats({
        totalUsers: usersRes.data.length,
        totalComplaints: complaints.length,
        activeCategories: categoriesRes.data.filter(c => c.isActive).length,
        resolvedToday: complaints.filter(c => 
          c.status === 'Resolved' && 
          new Date(c.updatedAt).toDateString() === today
        ).length
      })
    } catch (error) {
      console.error('Error fetching stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    removeAuth()
    window.location.href = '/'
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Admin Dashboard</h1>
        <div className="nav-links">
          <Link to="/admin/users">User Management</Link>
          <Link to="/admin/categories">Categories</Link>
          <Link to="/admin/reports">Reports</Link>
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>System Overview</h2>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>Total Users</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{stats.totalUsers}</p>
          </div>
          
          <div className="card">
            <h3>Total Complaints</h3>
            <p style={{ fontSize: '2rem', color: '#ff9500' }}>{stats.totalComplaints}</p>
          </div>
          
          <div className="card">
            <h3>Active Categories</h3>
            <p style={{ fontSize: '2rem', color: '#00ff00' }}>{stats.activeCategories}</p>
          </div>
          
          <div className="card">
            <h3>Resolved Today</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{stats.resolvedToday}</p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="card">
            <h3>User Management</h3>
            <p>Add, edit, or remove users from the system</p>
            <Link to="/admin/users">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Manage Users
              </button>
            </Link>
          </div>
          
          <div className="card">
            <h3>Category Management</h3>
            <p>Manage complaint categories</p>
            <Link to="/admin/categories">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Manage Categories
              </button>
            </Link>
          </div>
          
          <div className="card">
            <h3>Reports & Analytics</h3>
            <p>Generate system reports and analytics</p>
            <Link to="/admin/reports">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                View Reports
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AdminDashboard