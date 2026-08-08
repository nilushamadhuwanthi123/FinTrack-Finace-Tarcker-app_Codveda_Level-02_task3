import { useState } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext.jsx';
import { readStorage, STORAGE_KEYS } from './utils/storage.js';
import Onboarding from './components/onboarding/Onboarding.jsx';
import AppLayout from './components/layout/AppLayout.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Transactions from './pages/Transactions.jsx';
import Goals from './pages/Goals.jsx';
import Reports from './pages/Reports.jsx';
import Settings from './pages/Settings.jsx';

function AppShell() {
  const [onboardingDone, setOnboardingDone] = useState(() =>
    readStorage(STORAGE_KEYS.ONBOARDING_DONE, false)
  );

  if (!onboardingDone) {
    return <Onboarding onComplete={() => setOnboardingDone(true)} />;
  }

  return (
    <HashRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="transactions" element={<Transactions />} />
          <Route path="goals" element={<Goals />} />
          <Route path="reports" element={<Reports />} />
          <Route
            path="settings"
            element={<Settings onReplayOnboarding={() => setOnboardingDone(false)} />}
          />
        </Route>
      </Routes>
    </HashRouter>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}
