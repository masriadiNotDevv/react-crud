import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Login from './pages/Login'
import Home from './pages/Home'
import DetailBarang from './pages/DetailBarang'
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/detail_barang/:id" element={<DetailBarang />} />
        <Route path="/home" element={<Home /> } /> 
      </Routes>
    </BrowserRouter>
  )
}