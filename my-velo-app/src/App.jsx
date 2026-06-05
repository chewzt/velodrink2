import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import ClientPage from './ClientPage'
import AdminLayout from './AdminLayout'
import AdminDrinks from './AdminDrinks' // 👈 引入新组件

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ClientPage />} />
        
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Navigate to="/admin/drinks" replace />} />
          {/* 👈 这里！把占位符换成刚建好的 AdminDrinks */}
          <Route path="drinks" element={<AdminDrinks />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}