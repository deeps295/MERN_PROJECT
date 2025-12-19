import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'
import { removeAuth } from '../../utils/auth'

const TechnicianTasks = () => {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const response = await api.get('/complaints/my-tasks')
      setTasks(response.data)
    } catch (error) {
      console.error('Error fetching tasks:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleLogout = () => {
    removeAuth()
    window.location.href = '/'
  }

  const [workPhoto, setWorkPhoto] = useState(null)

  const updateTaskStatus = async (id, newStatus) => {
    try {
      await api.put(`/complaints/${id}/status`, { status: newStatus })
      setTasks(tasks.map(task => 
        task._id === id ? { ...task, status: newStatus } : task
      ))
      alert(`Task marked as ${newStatus}`)
    } catch (error) {
      alert('Error updating status: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const uploadWorkPhoto = async (taskId) => {
    if (workPhoto) {
      try {
        const formData = new FormData()
        formData.append('photo', workPhoto)
        
        await api.post(`/complaints/${taskId}/work-photo`, formData, {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        })
        
        alert('Work photo uploaded successfully!')
        setWorkPhoto(null)
        fetchTasks() // Refresh data
      } catch (error) {
        alert('Error uploading photo: ' + (error.response?.data?.message || 'Server error'))
      }
    }
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Technician Tasks</h1>
        <div className="nav-links">
          <button onClick={handleLogout} className="neon-button" style={{padding: '8px 16px'}}>Logout</button>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <h2 style={{ color: '#00d4ff', marginBottom: '2rem' }}>Available Tasks</h2>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>Available Tasks</h3>
            <p style={{ fontSize: '2rem', color: '#00d4ff' }}>{tasks.length}</p>
          </div>
          
          <div className="card">
            <h3>In Progress</h3>
            <p style={{ fontSize: '2rem', color: '#ff9500' }}>
              {tasks.filter(t => t.status === 'In Progress').length}
            </p>
          </div>
          
          <div className="card">
            <h3>Completed</h3>
            <p style={{ fontSize: '2rem', color: '#00ff00' }}>
              {tasks.filter(t => t.status === 'Resolved').length}
            </p>
          </div>
        </div>

        <div className="neon-container" style={{ marginTop: '2rem' }}>
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Task List</h3>
          
          {tasks.map(task => (
            <div key={task._id} className="card" style={{ marginBottom: '1rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '2rem' }}>
                <div>
                  <h4>{task.title}</h4>
                  <p><strong>Category:</strong> {task.category}</p>
                  <p><strong>Location:</strong> {task.block}, Room {task.room}</p>
                  <p><strong>Student:</strong> {task.student?.name || 'Unknown'}</p>
                  <p><strong>Assigned Date:</strong> {new Date(task.createdAt).toLocaleDateString()}</p>
                  <p><strong>Status:</strong> 
                    <span className={`status-${task.status.toLowerCase().replace(' ', '-')}`}>
                      {task.status}
                    </span>
                  </p>
                </div>
                
                <div>
                  <h4>Actions</h4>
                  
                  {(task.status === 'Pending' || task.status === 'In Progress') && (
                    <button 
                      className="neon-button"
                      style={{ width: '100%', marginBottom: '0.5rem' }}
                      onClick={() => updateTaskStatus(task._id, 'In Progress')}
                    >
                      {task.status === 'Pending' ? 'Start Task' : 'Continue Task'}
                    </button>
                  )}
                  
                  {task.status === 'In Progress' && (
                    <>
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem' }}>
                          Upload Work Photo:
                        </label>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => setWorkPhoto(e.target.files[0])}
                          className="neon-input"
                          style={{ marginBottom: '0.5rem' }}
                        />
                        <button 
                          className="neon-button"
                          style={{ width: '100%', marginBottom: '0.5rem' }}
                          onClick={() => uploadWorkPhoto(task._id)}
                        >
                          Upload Photo
                        </button>
                      </div>
                      
                      <button 
                        className="neon-button"
                        style={{ width: '100%' }}
                        onClick={() => updateTaskStatus(task._id, 'Resolved')}
                      >
                        Mark Resolved
                      </button>
                    </>
                  )}
                  
                  {task.status === 'Resolved' && (
                    <div style={{ 
                      padding: '1rem', 
                      background: 'rgba(0, 255, 0, 0.1)', 
                      borderRadius: '5px',
                      textAlign: 'center'
                    }}>
                      <p style={{ color: '#00ff00' }}>✓ Task Completed</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default TechnicianTasks