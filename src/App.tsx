import { BrowserRouter, Route, Routes } from 'react-router-dom'
import AdminRoute from './components/AdminRoute'
import BrowseEvents from './components/BrowseEvents'
import EventDetails from './components/EventDetails'
import FaqPage from './components/FaqPage'
import LandingPage from './components/LandingPage'
import PaymentInformation from './components/PaymentInformation'
import SelectTicket from './components/SelectTicket'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/admin" element={<AdminRoute />} />
        <Route path="/events" element={<BrowseEvents />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
        <Route path="/events/:eventId/tickets" element={<SelectTicket />} />
        <Route path="/events/:eventId/payment" element={<PaymentInformation />} />
        <Route path="/faq" element={<FaqPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App