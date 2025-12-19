import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="page-container">
      <nav className="navbar">
        <h1>Hostel Management System</h1>
        <div className="nav-links">
          <Link to="/register">Register</Link>
          <Link to="/student/login">Login</Link>
        </div>
      </nav>
      
      <div className="content-wrapper">
        <div className="neon-container" style={{ textAlign: 'center', margin: '2rem auto', maxWidth: '1200px' }}>
        <h1 style={{ color: '#00d4ff', marginBottom: '2rem', fontSize: '3rem' }}>
          Welcome to Hostel Issue & Complaint Management System
        </h1>
        <p style={{ fontSize: '1.2rem', marginBottom: '3rem' }}>
          Efficiently manage and resolve hostel issues with our comprehensive system
        </p>
        
        <div className="dashboard-grid">
          <div className="card">
            <h3>Students</h3>
            <p>Submit and track your complaints</p>
            <Link to="/student/login">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Student Login
              </button>
            </Link>
          </div>
          
          <div className="card">
            <h3>Wardens</h3>
            <p>Manage and resolve complaints</p>
            <Link to="/warden/login">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Warden Portal
              </button>
            </Link>
          </div>
          
          <div className="card">
            <h3>Technicians</h3>
            <p>View assigned tasks</p>
            <Link to="/technician/login">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Technician Portal
              </button>
            </Link>
          </div>
          
          <div className="card">
            <h3>Admin</h3>
            <p>System administration</p>
            <Link to="/admin/login">
              <button className="neon-button" style={{ marginTop: '1rem' }}>
                Admin Portal
              </button>
            </Link>
          </div>
        </div>
        </div>
      </div>
    </div>
  )
}

export default Home