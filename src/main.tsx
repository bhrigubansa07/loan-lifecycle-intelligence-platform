import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./styles/ui.css";
import { IntelligenceModeProvider } from "./contexts/IntelligenceModeContext";
import { UserProfileProvider } from "./contexts/UserProfileContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import ErrorBoundary from "./components/ErrorBoundary";
import PageShell from "./components/layout/PageShell";
import Dashboard from "./pages/Dashboard";
import LoansView from "./pages/LoansView";
import AlertsView from "./pages/AlertsView";
import CompanyView from "./pages/CompanyView";
import SimulationView from "./pages/SimulationView";
import SettingsView from "./pages/SettingsView";

import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <PageShell />,
    children: [
      {
        index: true,
        element: <Dashboard />,
      },
      {
        path: "dashboard",
        element: <Dashboard />,
      },
      {
        path: "loans",
        element: <LoansView />,
      },
      {
        path: "company/:companyId",
        element: <CompanyView />,
      },
      {
        path: "alerts",
        element: <AlertsView />,
      },
      {
        path: "simulate",
        element: <SimulationView />,
      },
      {
        path: "settings",
        element: <SettingsView />,
      },
    ],
  },
]);

ReactDOM.createRoot(
  document.getElementById("root") as HTMLElement
).render(
  <React.StrictMode>
    <ErrorBoundary>
      <IntelligenceModeProvider>
        <ThemeProvider>
          <UserProfileProvider>
            <RouterProvider router={router} />
          </UserProfileProvider>
        </ThemeProvider>
      </IntelligenceModeProvider>
    </ErrorBoundary>
  </React.StrictMode>
);