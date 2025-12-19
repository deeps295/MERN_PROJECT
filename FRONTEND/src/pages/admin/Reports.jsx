import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

const Reports = () => {
  const [reportType, setReportType] = useState('daily')
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [reportData, setReportData] = useState({
    totalComplaints: 0,
    resolved: 0,
    pending: 0,
    inProgress: 0,
    categories: {}
  })
  const [complaints, setComplaints] = useState([])

  useEffect(() => {
    fetchComplaints()
  }, [])

  useEffect(() => {
    generateReportData()
  }, [complaints, reportType, selectedDate])

  const fetchComplaints = async () => {
    try {
      const response = await api.get('/complaints')
      setComplaints(response.data)
    } catch (error) {
      console.error('Error fetching complaints:', error)
    }
  }

  const generateReportData = () => {
    const filtered = filterComplaintsByDate(complaints)
    const categories = {}
    
    filtered.forEach(complaint => {
      categories[complaint.category] = (categories[complaint.category] || 0) + 1
    })

    setReportData({
      totalComplaints: filtered.length,
      resolved: filtered.filter(c => c.status === 'Resolved').length,
      pending: filtered.filter(c => c.status === 'Pending').length,
      inProgress: filtered.filter(c => c.status === 'In Progress').length,
      categories
    })
  }

  const filterComplaintsByDate = (complaints) => {
    const selected = new Date(selectedDate)
    
    return complaints.filter(complaint => {
      const complaintDate = new Date(complaint.createdAt)
      
      if (reportType === 'daily') {
        return complaintDate.toDateString() === selected.toDateString()
      } else if (reportType === 'weekly') {
        const weekStart = new Date(selected)
        weekStart.setDate(selected.getDate() - selected.getDay())
        const weekEnd = new Date(weekStart)
        weekEnd.setDate(weekStart.getDate() + 6)
        return complaintDate >= weekStart && complaintDate <= weekEnd
      } else if (reportType === 'monthly') {
        return complaintDate.getMonth() === selected.getMonth() && 
               complaintDate.getFullYear() === selected.getFullYear()
      } else if (reportType === 'yearly') {
        return complaintDate.getFullYear() === selected.getFullYear()
      }
      return false
    })
  }

  const generateReport = () => {
    generateReportData()
    alert(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report generated successfully!`)
  }

  const exportReport = () => {
    downloadCSV()
  }

  const downloadCSV = () => {
    const filtered = filterComplaintsByDate(complaints)
    
    const csvContent = [
      ['ID', 'Title', 'Category', 'Status', 'Student', 'Block', 'Room', 'Created Date', 'Updated Date'],
      ...filtered.map((complaint, index) => [
        index + 1,
        complaint.title,
        complaint.category,
        complaint.status,
        complaint.student?.name || 'Unknown',
        complaint.block,
        complaint.room,
        new Date(complaint.createdAt).toLocaleDateString(),
        new Date(complaint.updatedAt).toLocaleDateString()
      ])
    ].map(row => row.join(',')).join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv' })
    const url = window.URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${reportType}_report_${selectedDate}.csv`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Reports & Analytics</h1>
        <div className="nav-links">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/categories">Categories</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>Reports & Analytics</h2>
        
        <div className="neon-container" style={{ marginBottom: '2rem' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Generate Report</h3>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Report Type:</label>
              <select
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="neon-input"
              >
                <option value="daily">Daily Report</option>
                <option value="weekly">Weekly Report</option>
                <option value="monthly">Monthly Report</option>
                <option value="yearly">Yearly Report</option>
              </select>
            </div>
            
            <div className="form-group">
              <label>Select Date:</label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="neon-input"
              />
            </div>
            
            <div className="form-group">
              <label>&nbsp;</label>
              <button 
                className="neon-button"
                onClick={generateReport}
                style={{ width: '100%' }}
              >
                Generate Report
              </button>
            </div>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="card">
            <h3>Total Complaints</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{reportData.totalComplaints}</p>
            <p style={{ color: '#ccc' }}>{reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report</p>
          </div>
          
          <div className="card">
            <h3>Resolved</h3>
            <p style={{ fontSize: '2rem', color: '#00ff00' }}>{reportData.resolved}</p>
            <p style={{ color: '#ccc' }}>
              {reportData.totalComplaints > 0 ? ((reportData.resolved / reportData.totalComplaints) * 100).toFixed(1) : 0}% Resolution Rate
            </p>
          </div>
          
          <div className="card">
            <h3>Pending</h3>
            <p style={{ fontSize: '2rem', color: '#ff9500' }}>{reportData.pending}</p>
            <p style={{ color: '#ccc' }}>
              {reportData.totalComplaints > 0 ? ((reportData.pending / reportData.totalComplaints) * 100).toFixed(1) : 0}% Pending
            </p>
          </div>
        </div>

        <div className="dashboard-grid">
          <div className="neon-container">
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Complaints by Category</h3>
            {Object.entries(reportData.categories).map(([category, count]) => (
              <div key={category} style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                padding: '0.5rem 0',
                borderBottom: '1px solid #333'
              }}>
                <span>{category}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div style={{ 
                    width: '100px', 
                    height: '10px', 
                    background: '#333', 
                    borderRadius: '5px',
                    overflow: 'hidden'
                  }}>
                    <div style={{ 
                      width: `${Object.values(reportData.categories).length > 0 ? (count / Math.max(...Object.values(reportData.categories))) * 100 : 0}%`,
                      height: '100%',
                      background: '#00d4ff'
                    }}></div>
                  </div>
                  <span style={{ color: '#00d4ff', minWidth: '30px' }}>{count}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="neon-container">
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Export Report</h3>
            
            <button 
              className="neon-button"
              onClick={exportReport}
              style={{ width: '100%' }}
            >
              Download as CSV
            </button>

            <div style={{ marginTop: '2rem', padding: '1rem', background: 'rgba(0, 212, 255, 0.1)', borderRadius: '5px' }}>
              <h4 style={{ color: '#00d4ff', marginBottom: '0.5rem' }}>Report Summary</h4>
              <p style={{ fontSize: '0.9rem', color: '#ccc' }}>
                This {reportType} report shows {reportData.totalComplaints} total complaints with a 
                {' '}{reportData.totalComplaints > 0 ? ((reportData.resolved / reportData.totalComplaints) * 100).toFixed(1) : 0}% resolution rate.
                {Object.keys(reportData.categories).length > 0 && 
                  ` The most common issue category is ${Object.entries(reportData.categories).sort((a, b) => b[1] - a[1])[0][0]}.`
                }
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Reports