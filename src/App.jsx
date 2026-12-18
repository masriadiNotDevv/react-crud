import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import DetailBarang from './pages/DetailBarang'
import Profile from './pages/Profile'
import Dashboard from './pages/admin_page/Dashboard'
import Register from './pages/Register'
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/detail_barang/:id" element={<DetailBarang />} />
        <Route path="/home" element={<Home /> } /> 
        <Route path="/profile" element={<Profile /> } /> 
        <Route path="/register" element={<Register />} /> 
        <Route path="/dashboard" element={<Dashboard /> } />

      </Routes>
    </BrowserRouter>
  )
}