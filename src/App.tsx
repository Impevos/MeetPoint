import { Routes, Route } from "react-router-dom";

import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import SignUp from "./components/SignUp";
import ForgotPassword from "./components/ForgotPassword";
import ResetPassword from "./components/ResetPassword";
import OrganizerOnboarding from "./components/OrganizerOnboarding";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />

      <Route path="/login" element={ <Login /> } />

      <Route path="/signup" element={ <SignUp /> } />

      <Route path="/forgot-password" element={ <ForgotPassword /> } />

      <Route path="/reset-password" element={ <ResetPassword /> } />

      <Route path="/organizer-onboarding" element={ <OrganizerOnboarding /> } />

    </Routes>
  );
}

export default App;