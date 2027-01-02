import { useCallback, useEffect, useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import AppShell from './components/AppShell';
import { ErrorState, LoadingState } from './components/Feedback';
import PublicLayout from './layouts/PublicLayout';
import AlertsPage from './pages/AlertsPage';
import CaregiversPage from './pages/CaregiversPage';
import DailyLogsPage from './pages/DailyLogsPage';
import EldersPage from './pages/EldersPage';
import ForgotPasswordPage from './pages/auth/ForgotPasswordPage';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import HomePage from './pages/public/HomePage';
import MedicationsPage from './pages/MedicationsPage';
import OverviewPage from './pages/OverviewPage';
import { useApiResource } from './hooks/useApiResource';
import { getElders } from './services/api';
import type { Elder } from './types/api';

function WorkspaceApp() {
  const loadElders = useCallback(() => getElders(), []);
  const eldersResource = useApiResource(loadElders);
  const elders = eldersResource.data ?? [];
  const [selectedElderId, setSelectedElderId] = useState<number | null>(null);
  const selectedElder = elders.find((elder) => elder.id === selectedElderId) ?? null;

  useEffect(() => {
    if (selectedElderId === null && elders.length > 0) setSelectedElderId(elders[0].id);
    if (selectedElderId !== null && elders.length > 0 && !elders.some((elder) => elder.id === selectedElderId)) {
      setSelectedElderId(elders[0].id);
    }
  }, [elders, selectedElderId]);

  function handleElderCreated(elder: Elder) {
    setSelectedElderId(elder.id);
    eldersResource.reload();
  }

  if (eldersResource.loading && eldersResource.data === null) {
    return <div className="startup-state"><LoadingState label="Connecting to the care workspace…" /></div>;
  }

  return <>
    {eldersResource.error && <div className="global-error"><ErrorState message={`Could not load elder profiles. ${eldersResource.error}`} /></div>}
    <Routes>
      <Route element={<AppShell elders={elders} eldersLoading={eldersResource.loading} selectedElderId={selectedElderId} onSelectElder={setSelectedElderId} />}>
        <Route index element={<Navigate to="overview" replace />} />
        <Route path="overview" element={<OverviewPage elder={selectedElder} />} />
        <Route path="elders" element={<EldersPage elders={elders} onCreated={handleElderCreated} />} />
        <Route path="caregivers" element={<CaregiversPage selectedElderId={selectedElderId} />} />
        <Route path="medications" element={<MedicationsPage elderId={selectedElderId} />} />
        <Route path="daily-logs" element={<DailyLogsPage elderId={selectedElderId} />} />
        <Route path="alerts" element={<AlertsPage elderId={selectedElderId} />} />
        <Route path="*" element={<Navigate to="overview" replace />} />
      </Route>
    </Routes>
  </>;
}

export default function App() {
  return <Routes>
    <Route element={<PublicLayout />}>
      <Route path="/" element={<HomePage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/forgot-password" element={<ForgotPasswordPage />} />
    </Route>
    <Route path="/app/*" element={<WorkspaceApp />} />
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>;
}
