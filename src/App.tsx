import { Routes, Route } from 'react-router-dom'
import LandingPage from './components/LandingPage'
import AdminRoute from './components/AdminRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/admin" element={<AdminRoute />} />
    </Routes>
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import BrowseEvents from './components/BrowseEvents'
import EventDetails from './components/EventDetails'
import LandingPage from './components/LandingPage'
import PaymentInformation from './components/PaymentInformation'
import SelectTicket from './components/SelectTicket'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/events" element={<BrowseEvents />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
        <Route path="/events/:eventId/tickets" element={<SelectTicket />} />
        <Route path="/events/:eventId/payment" element={<PaymentInformation />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
