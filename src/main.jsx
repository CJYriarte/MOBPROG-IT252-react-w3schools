import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HashRouter } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import App from "./App";
import "./styles/global.css";
import "./styles/spread.scss";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ThemeProvider>
      {/* HashRouter: pages live after the #, so a refresh never 404s on a static host. */}
      <HashRouter>
        <App />
      </HashRouter>
    </ThemeProvider>
  </StrictMode>,
);
