import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import Layout from './components/Layout';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import OPD from './pages/OPD';
import IPD from './pages/IPD';
import Emergency from './pages/Emergency';
import Teleconsult from './pages/Teleconsult';
import Pharmacy from './pages/Pharmacy';
import Lab from './pages/Lab';
import Dietary from './pages/Dietary';
import Billing from './pages/Billing';
import Insurance from './pages/Insurance';
import MedicalRecords from './pages/MedicalRecords';
import Notifications from './pages/Notifications';
import Analytics from './pages/Analytics';
import Admin from './pages/Admin';
import PatientApp from './pages/patient/PatientApp';
import SmartShowcase from './pages/SmartShowcase';
import './index.css';

function LoginGuard() {
  const { isLoggedIn, currentRole } = useApp();
  if (isLoggedIn) {
    if (currentRole === 'patient') return <Navigate to="/patient" replace />;
    return <Navigate to="/" replace />;
  }
  return <Login />;
}

function AuthGuard({ children }: { children?: React.ReactNode }) {
  const { isLoggedIn, currentRole } = useApp();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (currentRole === 'patient') return <Navigate to="/patient" replace />;
  return <Layout>{children}</Layout>;
}

function PatientGuard({ children }: { children?: React.ReactNode }) {
  const { isLoggedIn, currentRole } = useApp();
  if (!isLoggedIn) return <Navigate to="/login" replace />;
  if (currentRole !== 'patient') return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginGuard />} />
          <Route path="/patient/*" element={<PatientGuard><PatientApp /></PatientGuard>} />
          <Route path="/"          element={<AuthGuard><Dashboard /></AuthGuard>} />
          <Route path="/opd"       element={<AuthGuard><OPD /></AuthGuard>} />
          <Route path="/ipd"       element={<AuthGuard><IPD /></AuthGuard>} />
          <Route path="/emergency" element={<AuthGuard><Emergency /></AuthGuard>} />
          <Route path="/teleconsult" element={<AuthGuard><Teleconsult /></AuthGuard>} />
          <Route path="/pharmacy"  element={<AuthGuard><Pharmacy /></AuthGuard>} />
          <Route path="/lab"       element={<AuthGuard><Lab /></AuthGuard>} />
          <Route path="/dietary"   element={<AuthGuard><Dietary /></AuthGuard>} />
          <Route path="/billing"   element={<AuthGuard><Billing /></AuthGuard>} />
          <Route path="/insurance" element={<AuthGuard><Insurance /></AuthGuard>} />
          <Route path="/records"   element={<AuthGuard><MedicalRecords /></AuthGuard>} />
          <Route path="/notifications" element={<AuthGuard><Notifications /></AuthGuard>} />
          <Route path="/analytics" element={<AuthGuard><Analytics /></AuthGuard>} />
          <Route path="/admin"     element={<AuthGuard><Admin /></AuthGuard>} />
          <Route path="/smart"     element={<AuthGuard><SmartShowcase /></AuthGuard>} />
          <Route path="*"          element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AppProvider>
  );
}
