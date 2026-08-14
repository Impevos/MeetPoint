import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import "./index.css";
// i18n'i App'ten önce içe aktarmak şart: bileşenler çizilmeye başladığında
// dil zaten seçilmiş olsun, ilk karede İngilizce metin görünmesin.
import "./lib/i18n.ts";
import App from "./App.tsx";
import MissingEnvNotice from "./components/MissingEnvNotice.tsx";
import ScrollToTop from "./components/ScrollToTop.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <ScrollToTop />
      <MissingEnvNotice />
      <App />
    </BrowserRouter>
  </StrictMode>
);