import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./index.css";
import App from "./App.tsx";
import MissingEnvNotice from "./components/MissingEnvNotice.tsx";
import RequireAuth from "./components/RequireAuth.tsx";
import OrganizerWorkspace from "./components/OrganizerWorkspace.tsx";
import { LanguageProvider, ThemeProvider } from "./i18n.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider>
      <LanguageProvider>
        <BrowserRouter>
        <MissingEnvNotice />
        <Routes>
          <Route element={<RequireAuth />}>
            <Route path="/organizer" element={<OrganizerWorkspace />} />
            <Route path="/organizer/profile" element={<OrganizerWorkspace />} />
            <Route path="/organizer/settings" element={<OrganizerWorkspace />} />
          </Route>
          <Route path="/*" element={<App />} />
        </Routes>
        </BrowserRouter>
      </LanguageProvider>
    </ThemeProvider>
  </StrictMode>,
);
