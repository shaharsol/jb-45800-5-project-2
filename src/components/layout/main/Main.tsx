import { Navigate, Route, Routes } from 'react-router-dom'
import Home from '../../home/Home'
import Reports from '../../reports/Reports'
import Recommendtions from '../../recommendtions/Recommendtions'
import About from '../../about/About'
import NotFound from '../not-found/NotFound'

export default function Main() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/home" />} />
      <Route path="/home" element={<Home />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/recommendtions" element={<Recommendtions />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}