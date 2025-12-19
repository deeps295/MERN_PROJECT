import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const ManageComplaints = () => {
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

  const [selectedComplaint, setSelectedComplaint] = useState(null)
  const [comment, setComment] = useState('')

  const updateStatus = async (id, newStatus) => {
    try {
      await api.put(`/complaints/${id}/status`, { status: newStatus })
      setComplaints(complaints.map(c => 
        c._id === id ? { ...c, status: newStatus } : c
      ))
      alert('Status updated successfully!')
    } catch (error) {
      alert('Error updating status: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const addComment = async (id) => {
    if (comment.trim()) {
      try {
        await api.post(`/complaints/${id}/comment`, { comment })
        setComment('')
        alert('Comment added successfully!')
        fetchComplaints() // Refresh data
      } catch (error) {
        alert('Error adding comment: ' + (error.response?.data?.message || 'Server error'))
      }
    }
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Manage Complaints</h1>
        <div className="nav-links">
          <Link to="/warden/dashboard">Dashboard</Link>
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>All Complaints</h2>
        
        {loading ? (
          <div className="neon-container" style={{ textAlign: 'center' }}>
            <p>Loading complaints...</p>
          </div>
        ) : complaints.length === 0 ? (
          <div className="neon-container" style={{ textAlign: 'center' }}>
            <p>No complaints found.</p>
          </div>
        ) : (
          <div className="neon-container">
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid #00d4ff' }}>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Title</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Student</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Location</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                    <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {complaints.map(complaint => (
                    <tr key={complaint._id || complaint.id} style={{ borderBottom: '1px solid #333' }}>
                      <td style={{ padding: '1rem' }}>{complaint._id?.slice(-6) || 'N/A'}</td>
                      <td style={{ padding: '1rem' }}>{complaint.title || 'No Title'}</td>
                      <td style={{ padding: '1rem' }}>{complaint.category || 'No Category'}</td>
                      <td style={{ padding: '1rem' }}>
                        {complaint.student?.name || 'Unknown'}<br/>
                        <small style={{ color: '#ccc' }}>{complaint.student?.rollNo || 'N/A'}</small>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        {complaint.block || 'N/A'}<br/>
                        <small style={{ color: '#ccc' }}>{complaint.room || 'N/A'}</small>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <span className={`status-${(complaint.status || 'pending').toLowerCase().replace(' ', '-')}`}>
                          {complaint.status || 'Pending'}
                        </span>
                      </td>
                      <td style={{ padding: '1rem' }}>
                        <button 
                          className="neon-button" 
                          style={{ marginRight: '0.5rem', padding: '5px 10px', fontSize: '0.8rem' }}
                          onClick={() => setSelectedComplaint(complaint)}
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {selectedComplaint && (
          <div className="neon-container" style={{ marginTop: '2rem' }}>
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>
              Complaint Details - #{selectedComplaint._id?.slice(-6)}
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
              <div>
                <h4>Complaint Information</h4>
                <p><strong>Title:</strong> {selectedComplaint.title}</p>
                <p><strong>Category:</strong> {selectedComplaint.category}</p>
                <p><strong>Description:</strong> {selectedComplaint.description}</p>
                <p><strong>Date:</strong> {new Date(selectedComplaint.createdAt).toLocaleDateString()}</p>
                <p><strong>Current Status:</strong> 
                  <span className={`status-${selectedComplaint.status.toLowerCase().replace(' ', '-')}`}>
                    {selectedComplaint.status}
                  </span>
                </p>
              </div>
              
              <div>
                <h4>Student Details</h4>
                <p><strong>Name:</strong> {selectedComplaint.student?.name || 'Unknown'}</p>
                <p><strong>Roll No:</strong> {selectedComplaint.student?.rollNo || 'N/A'}</p>
                <p><strong>Block:</strong> {selectedComplaint.block}</p>
                <p><strong>Room:</strong> {selectedComplaint.room}</p>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4>Update Status</h4>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                <button 
                  className="neon-button"
                  onClick={() => updateStatus(selectedComplaint._id, 'In Progress')}
                >
                  Mark In Progress
                </button>
                <button 
                  className="neon-button"
                  onClick={() => updateStatus(selectedComplaint._id, 'Resolved')}
                >
                  Mark Resolved
                </button>
              </div>
            </div>

            <div style={{ marginTop: '2rem' }}>
              <h4>Add Comment</h4>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="neon-input"
                rows="3"
                placeholder="Add your comment here..."
              />
              <button 
                className="neon-button"
                style={{ marginTop: '1rem' }}
                onClick={() => addComment(selectedComplaint._id)}
              >
                Add Comment
              </button>
            </div>

            <button 
              className="neon-button"
              style={{ marginTop: '2rem' }}
              onClick={() => setSelectedComplaint(null)}
            >
              Close Details
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default ManageComplaints