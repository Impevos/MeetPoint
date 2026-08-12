import { Route, Routes } from 'react-router-dom'

import AdminEvents from './components/AdminEvents'
import AdminFinance from './components/AdminFinance'
import AdminPanel from './components/AdminPanel'
import AdminReports from './components/AdminReports'
import AdminRoute from './components/AdminRoute'
import AdminSettings from './components/AdminSettings'
import AdminUsers from './components/AdminUsers'
import AdminWorkers from './components/AdminWorkers'

import BrowseEvents from './components/BrowseEvents'
import EventDetails from './components/EventDetails'
import HelpCenter from './components/HelpCenter'
import LandingPage from './components/LandingPage'
import OrganizerFaq from './components/OrganizerFaq'
import PaymentInformation from './components/PaymentInformation'
import SelectTicket from './components/SelectTicket'

import Login from './components/Login'
import SignUp from './components/SignUp'
import ForgotPassword from './components/ForgotPassword'
import ResetPassword from './components/ResetPassword'
import OrganizerOnboarding from './components/OrganizerOnboarding'

import WorkerRoute from './components/WorkerRoute'
import UserProfile from './components/UserProfile'
import OrganizerWorkspace from './pages/OrganizerWorkspace'

function App() {
  return (
    <div className="min-h-screen">
      <Routes>
        <Route path="/" element={<LandingPage />} />

        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/organizer-onboarding" element={<OrganizerOnboarding />} />

        <Route path="/admin" element={<AdminRoute />}>
          <Route index element={<AdminPanel />} />
          <Route path="users" element={<AdminUsers />} />
          <Route path="workers" element={<AdminWorkers />} />
          <Route path="events" element={<AdminEvents />} />
          <Route path="finance" element={<AdminFinance />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="/events" element={<BrowseEvents />} />
        <Route path="/events/:eventId" element={<EventDetails />} />
        <Route path="/events/:eventId/tickets" element={<SelectTicket />} />
        <Route path="/events/:eventId/payment" element={<PaymentInformation />} />

        <Route path="/organizer-faq" element={<OrganizerFaq />} />
        <Route path="/help" element={<HelpCenter />} />
        <Route path="/worker" element={<WorkerRoute />} />
        <Route path="/dashboard" element={<UserProfile />} />

        {/* MEET-6 Organizer workspace */}
        <Route path="/organizer" element={<OrganizerWorkspace />} />
        <Route path="/organizer/profile" element={<OrganizerWorkspace />} />
        <Route path="/organizer/settings" element={<OrganizerWorkspace />} />
      </Routes>
    </div>
  )
}

export default App
