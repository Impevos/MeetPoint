import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./index.css";
import App from "./App.tsx";
import MissingEnvNotice from "./components/MissingEnvNotice.tsx";
import Meet6OrganizerLink from "./components/Meet6OrganizerLink.tsx";
import OrganizerWorkspace from "./pages/OrganizerWorkspace.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <MissingEnvNotice />
      <Meet6OrganizerLink />
      <Routes>
        <Route path="/organizer" element={<OrganizerWorkspace />} />
        <Route path="/organizer/profile" element={<OrganizerWorkspace />} />
        <Route path="/organizer/settings" element={<OrganizerWorkspace />} />
        <Route path="/*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
