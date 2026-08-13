import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import "./index.css";
import "./theme/global-theme.css";
import App from "./App.tsx";
import MissingEnvNotice from "./components/MissingEnvNotice.tsx";
import RequireAuth from "./components/RequireAuth.tsx";
import OrganizerWorkspace from "./pages/OrganizerWorkspace.tsx";
import { LanguageProvider } from "./i18n/LanguageContext.tsx";
import { ThemeProvider } from "./theme/ThemeProvider.tsx";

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
