import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../../utils/api'

const CategoryManagement = () => {
  const [categories, setCategories] = useState([])

  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories/all')
      setCategories(response.data)
    } catch (error) {
      alert('Error fetching categories: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const [showAddForm, setShowAddForm] = useState(false)
  const [newCategory, setNewCategory] = useState({
    name: '',
    description: ''
  })

  const handleAddCategory = async (e) => {
    e.preventDefault()
    try {
      await api.post('/categories', newCategory)
      setNewCategory({ name: '', description: '' })
      setShowAddForm(false)
      fetchCategories()
      alert('Category added successfully!')
    } catch (error) {
      alert('Error adding category: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  const deleteCategory = async (id) => {
    if (window.confirm('Are you sure you want to delete this category?')) {
      try {
        await api.delete(`/categories/${id}`)
        fetchCategories()
        alert('Category deleted successfully!')
      } catch (error) {
        alert('Error deleting category: ' + (error.response?.data?.message || 'Server error'))
      }
    }
  }

  const toggleCategoryStatus = async (id) => {
    const category = categories.find(c => c._id === id)
    try {
      await api.put(`/categories/${id}`, { isActive: !category.isActive })
      fetchCategories()
    } catch (error) {
      alert('Error updating category: ' + (error.response?.data?.message || 'Server error'))
    }
  }

  return (
    <div>
      <nav className="navbar">
        <h1>Category Management</h1>
        <div className="nav-links">
          <Link to="/admin/dashboard">Dashboard</Link>
          <Link to="/admin/users">Users</Link>
          <Link to="/admin/reports">Reports</Link>
          <Link to="/">Logout</Link>
        </div>
      </nav>

      <div style={{ padding: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <h2 style={{ color: '#00d4ff' }}>Category Management</h2>
          <button 
            className="neon-button"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? 'Cancel' : 'Add New Category'}
          </button>
        </div>

        {showAddForm && (
          <div className="neon-container" style={{ marginBottom: '2rem' }}>
            <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>Add New Category</h3>
            <form onSubmit={handleAddCategory}>
              <div className="form-group">
                <label>Category Name:</label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) => setNewCategory({...newCategory, name: e.target.value})}
                  className="neon-input"
                  required
                />
              </div>
              
              <div className="form-group">
                <label>Description:</label>
                <textarea
                  value={newCategory.description}
                  onChange={(e) => setNewCategory({...newCategory, description: e.target.value})}
                  className="neon-input"
                  rows="3"
                  required
                />
              </div>
              
              <button type="submit" className="neon-button" style={{ marginTop: '1rem' }}>
                Add Category
              </button>
            </form>
          </div>
        )}

        <div className="neon-container">
          <h3 style={{ color: '#00d4ff', marginBottom: '1rem' }}>All Categories</h3>
          
          <div className="dashboard-grid">
            {categories.map(category => (
              <div key={category._id} className="card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                  <h4>{category.name}</h4>
                  <span style={{ 
                    color: category.isActive ? '#00ff00' : '#ff4444',
                    fontSize: '0.9rem'
                  }}>
                    {category.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                
                <p style={{ color: '#ccc', marginBottom: '1rem' }}>
                  {category.description}
                </p>
                
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button 
                    className="neon-button"
                    style={{ 
                      padding: '5px 10px', 
                      fontSize: '0.8rem',
                      background: category.isActive ? '#ff9500' : '#00d4ff'
                    }}
                    onClick={() => toggleCategoryStatus(category._id)}
                  >
                    {category.isActive ? 'Deactivate' : 'Activate'}
                  </button>
                  
                  <button 
                    className="neon-button"
                    style={{ 
                      padding: '5px 10px', 
                      fontSize: '0.8rem', 
                      background: '#ff4444' 
                    }}
                    onClick={() => deleteCategory(category._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default CategoryManagement