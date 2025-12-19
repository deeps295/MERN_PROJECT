import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

const UserManagement = () => {
  const [users, setUsers] = useState([])

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      const response = await api.get('/users')
      setUsers(response.data)
    } catch (error) {
      alert('Error fetching users: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const [showAddForm, setShowAddForm] = useState(false)
  const [newUser, setNewUser] = useState({
    name: '',
    email: '',
    role: 'student',
    password: ''
  })

  const handleAddUser = async (e) => {
    e.preventDefault()
    try {
      await api.post('/users', newUser)
      setNewUser({ name: '', email: '', role: 'student', password: '' })
      setShowAddForm(false)
      fetchUsers()
      alert('User added successfully!')
    } catch (error) {
      alert('Error adding user: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const deleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${id}`)
        fetchUsers()
        alert('User deleted successfully!')
      } catch (error) {
        alert('Error deleting user: ' + (error.response?.data?.message || 'Server error'))
      }
    }
  }

  const toggleUserStatus = async (id) => {
    const user = users.find(u => u._id === id)
    try {
      await api.put(`/users/${id}`, { isActive: !user.isActive })
      fetchUsers()
    } catch (error) {
      alert('Error updating user: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  return (
    <div>
      <nav className="navbar">
        <h1>User Management</h1>
        <div className="nav-links">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/categories">Categories</Link>
          <Link to="/admin/reports">Reports</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#00d4ff' }}>User Management</h2>
          <button 
            className="neon-button"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : 'Add New User'}
          </button>
        </div>

        {showAddForm && (
          <div className="neon-container" style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Add New User</h3>
            <form onSubmit={handleAddUser}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>Name:</label>
                  <input
                    type="text"
                    value={newUser.name}
                    onChange={(e) => setNewUser({...newUser, name: e.target.value})}
                    className="neon-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Email:</label>
                  <input
                    type="email"
                    value={newUser.email}
                    onChange={(e) => setNewUser({...newUser, email: e.target.value})}
                    className="neon-input"
                    required
                  />
                </div>
                
                <div className="form-group">
                  <label>Role:</label>
                  <select
                    value={newUser.role}
                    onChange={(e) => setNewUser({...newUser, role: e.target.value})}
                    className="neon-input"
                  >
                    <option value="student">Student</option>
                    <option value="warden">Warden</option>
                    <option value="technician">Technician</option>
                    <option value="admin">Admin</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>Password:</label>
                  <input
                    type="password"
                    value={newUser.password}
                    onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                    className="neon-input"
                    required
                  />
                </div>
              </div>
              
              <button type="submit" className="neon-button" style={{ marginTop: '1rem' }}>
                Add User
              </button>
            </form>
          </div>
        )}

        <div className="neon-container">
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>All Users</h3>
          
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #00d4ff' }}>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>ID</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Name</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Email</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Role</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                  <th style={{ padding: '1rem', textAlign: 'left' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user, index) => (
                  <tr key={user._id} style={{ borderBottom: '1px solid #333' }}>
                    <td style={{ padding: '1rem' }}>{index + 1}</td>
                    <td style={{ padding: '1rem' }}>{user.name}</td>
                    <td style={{ padding: '1rem' }}>{user.email}</td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ 
                        background: user.role === 'admin' ? '#ff4444' : 
                                   user.role === 'warden' ? '#ff9500' : 
                                   user.role === 'technician' ? '#00d4ff' : '#00ff00',
                        padding: '4px 8px',
                        borderRadius: '4px',
                        fontSize: '0.8rem'
                      }}>
                        {user.role.toUpperCase()}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <span style={{ color: user.isActive !== false ? '#00ff00' : '#ff4444' }}>
                        {user.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>
                      <button 
                        className="neon-button"
                        style={{ marginRight: '0.5rem', padding: '5px 10px', fontSize: '0.8rem' }}
                        onClick={() => toggleUserStatus(user._id)}
                      >
                        {user.isActive !== false ? 'Deactivate' : 'Activate'}
                      </button>
                      <button 
                        className="neon-button"
                        style={{ padding: '5px 10px', fontSize: '0.8rem', background: '#ff4444' }}
                        onClick={() => deleteUser(user._id)}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserManagement