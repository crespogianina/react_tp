import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ParticipantesProvider } from "./context/ParticipantesContext.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ParticipantesProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ParticipantesProvider>
  </StrictMode>,
);
