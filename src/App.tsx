import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BrowseEvents from './components/BrowseEvents'
import LandingPage from './components/LandingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/events" element={<BrowseEvents />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
