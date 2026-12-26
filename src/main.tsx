import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { PreferencesProvider } from "./i18n/Preferences";
import "./styles.css";
import "./theme.css";
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <PreferencesProvider>
      <App />
    </PreferencesProvider>
  </React.StrictMode>,
);
import "./readability.css";
import "./hero-scenes.css";
import "./logo.css";
import "./responsive.css";
import "./motion.css";
import "./contacts.css";
