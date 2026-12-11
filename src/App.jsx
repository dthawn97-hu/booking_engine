import { Navigate, Route, Routes } from 'react-router-dom'
import Layout from './components/Layout'
import Search from './pages/Search'
import Hotel from './pages/Hotel'
import Room from './pages/Room'
import Checkout from './pages/Checkout'
import Done from './pages/Done'
import Lookup from './pages/Lookup'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="dat-phong" element={<Search />} />
        <Route path="dat-phong/tra-cuu" element={<Lookup />} />
        <Route path="dat-phong/xac-nhan/:code" element={<Done />} />
        <Route path="dat-phong/:id" element={<Hotel />} />
        <Route path="dat-phong/:id/phong/:roomId" element={<Room />} />
        <Route path="dat-phong/:id/thanh-toan" element={<Checkout />} />
        <Route path="*" element={<Navigate to="/dat-phong" replace />} />
      </Route>
    </Routes>
  )
}
