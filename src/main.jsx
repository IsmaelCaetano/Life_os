import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import "./index.css";
import { useLifeStore } from "./store/useLifeStore";
import AppErrorBoundary from "./components/common/AppErrorBoundary";

const applyTheme = () => {
  const theme = useLifeStore.getState().settings.theme;
  document.documentElement.classList.toggle("dark", theme === "dark");
};

applyTheme();
useLifeStore.subscribe((state) => {
  document.documentElement.classList.toggle("dark", state.settings.theme === "dark");
});
void useLifeStore.getState().bootstrap();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </AppErrorBoundary>
  </React.StrictMode>
);
