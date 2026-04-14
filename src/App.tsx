import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppProvider } from './context/AppContext';
import Layout from './components/Layout';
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
import './index.css';

export default function App() {
  return (
    <AppProvider>
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/opd" element={<OPD />} />
            <Route path="/ipd" element={<IPD />} />
            <Route path="/emergency" element={<Emergency />} />
            <Route path="/teleconsult" element={<Teleconsult />} />
            <Route path="/pharmacy" element={<Pharmacy />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/dietary" element={<Dietary />} />
            <Route path="/billing" element={<Billing />} />
            <Route path="/insurance" element={<Insurance />} />
            <Route path="/records" element={<MedicalRecords />} />
            <Route path="/notifications" element={<Notifications />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/admin" element={<Admin />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </AppProvider>
  );
}
