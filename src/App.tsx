import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BrowseEvents from './components/BrowseEvents'
import EventDetails from './components/EventDetails'
import LandingPage from './components/LandingPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/events" element={<BrowseEvents />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
