import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { IntelligenceModeProvider } from "./contexts/IntelligenceModeContext";
import PageShell from "./components/layout/PageShell";
import Dashboard from "./pages/Dashboard";
import LoansView from "./pages/LoansView";
import CompanyView from "./pages/CompanyView";
import AlertsView from "./pages/AlertsView";
import SimulationView from "./pages/SimulationView";

export default function App() {
  return (
    <IntelligenceModeProvider>
      <BrowserRouter>
        <Routes>
          {/* 🔑 Root layout */}
          <Route path="/" element={<PageShell />}>
            {/* Default */}
            <Route index element={<Navigate to="/dashboard" replace />} />

            {/* Main pages */}
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="loans" element={<LoansView />} />
            <Route path="company/:companyId" element={<CompanyView />} />
            <Route path="alerts" element={<AlertsView />} />
            <Route path="simulate" element={<SimulationView />} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </IntelligenceModeProvider>
  );
}