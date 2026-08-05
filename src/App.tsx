import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminRoute />} />
    </Routes>
  )
}

export default App
