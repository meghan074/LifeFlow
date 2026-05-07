import { Routes, Route } from 'react-router-dom'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'

import UserDashboard from './pages/user/UserDashboard'
import CreateRequest from './pages/user/CreateRequest'

import DonorDashboard from './pages/donor/DonorDashboard'
import HospitalDashboard from './pages/hospital/HospitalDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'

function App() {
  return (
    <Routes>

      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      <Route path="/dashboard" element={<UserDashboard />} />

      <Route path="/create-request" element={<CreateRequest />} />

      <Route path="/donor-dashboard" element={<DonorDashboard />} />

      <Route path="/hospital-dashboard" element={<HospitalDashboard />} />

      <Route path="/admin-dashboard" element={<AdminDashboard />} />

    </Routes>
  )
}

export default App