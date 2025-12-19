import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'
import Home from './pages/Home'
import Register from './pages/Register'
import StudentLogin from './pages/student/StudentLogin'
import StudentDashboard from './pages/student/StudentDashboard'
import NewComplaint from './pages/student/NewComplaint'
import WardenLogin from './pages/warden/WardenLogin'
import WardenDashboard from './pages/warden/WardenDashboard'
import ManageComplaints from './pages/warden/ManageComplaints'
import TechnicianLogin from './pages/technician/TechnicianLogin'
import TechnicianTasks from './pages/technician/TechnicianTasks'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import UserManagement from './pages/admin/UserManagement'
import CategoryManagement from './pages/admin/CategoryManagement'
import Reports from './pages/admin/Reports'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student/login" element={<StudentLogin />} />
          <Route path="/warden/login" element={<WardenLogin />} />
          <Route path="/technician/login" element={<TechnicianLogin />} />
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/student/dashboard" element={
            <ProtectedRoute requiredRole="student">
              <StudentDashboard />
            </ProtectedRoute>
          } />
          <Route path="/student/new-complaint" element={
            <ProtectedRoute requiredRole="student">
              <NewComplaint />
            </ProtectedRoute>
          } />
          <Route path="/warden/dashboard" element={
            <ProtectedRoute requiredRole="warden">
              <WardenDashboard />
            </ProtectedRoute>
          } />
          <Route path="/warden/manage-complaints" element={
            <ProtectedRoute requiredRole="warden">
              <ManageComplaints />
            </ProtectedRoute>
          } />
          <Route path="/technician/tasks" element={
            <ProtectedRoute requiredRole="technician">
              <TechnicianTasks />
            </ProtectedRoute>
          } />
          <Route path="/admin/dashboard" element={
            <ProtectedRoute requiredRole="admin">
              <AdminDashboard />
            </ProtectedRoute>
          } />
          <Route path="/admin/users" element={
            <ProtectedRoute requiredRole="admin">
              <UserManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/categories" element={
            <ProtectedRoute requiredRole="admin">
              <CategoryManagement />
            </ProtectedRoute>
          } />
          <Route path="/admin/reports" element={
            <ProtectedRoute requiredRole="admin">
              <Reports />
            </ProtectedRoute>
          } />
        </Routes>
      </div>
    </Router>
  )
}

export default App