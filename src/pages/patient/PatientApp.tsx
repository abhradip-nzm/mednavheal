import React, { useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Home, Calendar, FileText, CreditCard, User, Smartphone, Monitor, Bell, LogOut, Activity } from 'lucide-react';
import { useApp, CREDENTIALS } from '../../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import PatientHome from './PatientHome';
import PatientAppointments from './PatientAppointments';
import PatientRecords from './PatientRecords';
import PatientPharmacy from './PatientPharmacy';
import PatientBills from './PatientBills';
import PatientProfile from './PatientProfile';

const TABS = [
  { id: 'home', label: 'Home', icon: Home, path: '/patient/home' },
  { id: 'appointments', label: 'Appts', icon: Calendar, path: '/patient/appointments' },
  { id: 'records', label: 'Records', icon: FileText, path: '/patient/records' },
  { id: 'bills', label: 'Bills', icon: CreditCard, path: '/patient/bills' },
  { id: 'profile', label: 'Profile', icon: User, path: '/patient/profile' },
];

const WEB_NAV = [
  { id: 'home', label: 'Home', icon: Home, path: '/patient/home' },
  { id: 'appointments', label: 'Appointments', icon: Calendar, path: '/patient/appointments' },
  { id: 'records', label: 'My Records', icon: FileText, path: '/patient/records' },
  { id: 'pharmacy', label: 'Medications', icon: Activity, path: '/patient/pharmacy' },
  { id: 'bills', label: 'Bills & Payments', icon: CreditCard, path: '/patient/bills' },
  { id: 'profile', label: 'Profile', icon: User, path: '/patient/profile' },
];

function MobileFrame({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useApp();

  const activeTab = TABS.find(t => location.pathname.startsWith(t.path.replace('/home', '')))?.id || 'home';
  const isHome = location.pathname === '/patient/home' || location.pathname === '/patient';

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: 'linear-gradient(135deg, #0F3D35 0%, #1E5C52 50%, #2D8073 100%)', padding: '20px' }}>
      {/* Phone frame */}
      <div style={{
        width: '390px',
        height: '844px',
        background: '#F7FAFC',
        borderRadius: '50px',
        boxShadow: '0 30px 80px rgba(0,0,0,0.5), inset 0 0 0 2px rgba(255,255,255,0.15)',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}>
        {/* Status bar */}
        <div style={{ background: 'white', padding: '12px 20px 6px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#1A202C' }}>9:41</span>
          {/* Dynamic island */}
          <div style={{ width: '110px', height: '32px', background: '#1A202C', borderRadius: '20px', position: 'absolute', top: '8px', left: '50%', transform: 'translateX(-50%)' }} />
          <div style={{ display: 'flex', gap: '5px', alignItems: 'center' }}>
            <div style={{ width: '15px', height: '8px', border: '1.5px solid #1A202C', borderRadius: '2px', position: 'relative' }}>
              <div style={{ width: '9px', height: '4px', background: '#34D399', borderRadius: '1px', margin: '1px 1px' }} />
              <div style={{ width: '2px', height: '4px', background: '#1A202C', position: 'absolute', right: '-4px', top: '1px', borderRadius: '0 1px 1px 0' }} />
            </div>
          </div>
        </div>

        {/* App header */}
        <div style={{ background: 'white', padding: '8px 20px 12px', borderBottom: '1px solid #EDF2F7', flexShrink: 0 }}>
          {isHome ? (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '12px', color: '#718096' }}>Good morning,</div>
                <div style={{ fontSize: '18px', fontWeight: 700, color: '#1A202C' }}>Priya Mehta 👋</div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ width: '34px', height: '34px', background: '#F7FAFC', border: '1px solid #E2E8F0', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }} onClick={() => showToast('No new notifications')}>
                  <Bell size={15} color="#4A5568" />
                </button>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ fontSize: '16px', fontWeight: 700, color: '#1A202C' }}>
                {TABS.find(t => location.pathname.startsWith(t.path.replace('/home', '')))?.label === 'Appts' ? 'Appointments' : TABS.find(t => location.pathname.startsWith(t.path.replace('/home', '')))?.label || 'Patient Portal'}
              </div>
            </div>
          )}
        </div>

        {/* Scrollable content */}
        <div style={{ flex: 1, overflow: 'auto', padding: '16px', paddingBottom: '0' }}>
          <Routes>
            <Route path="home" element={<PatientHome onNavigate={(tab) => navigate(`/patient/${tab}`)} />} />
            <Route path="appointments" element={<PatientAppointments />} />
            <Route path="records" element={<PatientRecords />} />
            <Route path="pharmacy" element={<PatientPharmacy />} />
            <Route path="bills" element={<PatientBills />} />
            <Route path="profile" element={<PatientProfile />} />
            <Route path="*" element={<Navigate to="/patient/home" replace />} />
          </Routes>
        </div>

        {/* Bottom tab bar */}
        <div style={{ background: 'white', borderTop: '1px solid #EDF2F7', display: 'flex', padding: '8px 0 24px', flexShrink: 0 }}>
          {TABS.map(tab => {
            const isActive = location.pathname === tab.path || (tab.path === '/patient/home' && location.pathname === '/patient');
            return (
              <button key={tab.id} onClick={() => navigate(tab.path)}
                style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', fontFamily: 'inherit' }}>
                <tab.icon size={20} color={isActive ? '#1E5C52' : '#A0AEC0'} />
                <span style={{ fontSize: '10px', color: isActive ? '#1E5C52' : '#A0AEC0', fontWeight: isActive ? 700 : 400 }}>{tab.label}</span>
                {isActive && <div style={{ width: '4px', height: '4px', borderRadius: '50%', background: '#1E5C52' }} />}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function WebLayout({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout, showToast, toast } = useApp();
  const cred = CREDENTIALS.find(c => c.role === 'patient');

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#F7FAFC' }}>
      {/* Sidebar */}
      <aside style={{ width: '240px', background: '#1E5C52', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 16px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ fontSize: '16px', fontWeight: 700, color: 'white', marginBottom: '2px' }}>MedNavHeal</div>
          <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Patient Portal</div>
        </div>

        <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto' }}>
          {WEB_NAV.map(item => {
            const isActive = location.pathname === item.path;
            return (
              <div key={item.id} onClick={() => navigate(item.path)}
                style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '10px 12px', borderRadius: '8px', marginBottom: '2px', cursor: 'pointer', background: isActive ? 'rgba(255,255,255,0.15)' : 'transparent', color: isActive ? 'white' : 'rgba(255,255,255,0.65)', fontSize: '13px', fontWeight: isActive ? 600 : 400, transition: 'all 0.15s' }}>
                <item.icon size={16} />
                {item.label}
              </div>
            );
          })}
        </nav>

        {/* User + logout */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', background: 'rgba(255,255,255,0.06)', borderRadius: '8px', marginBottom: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'white', flexShrink: 0 }}>PM</div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cred?.name}</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>Patient · P002</div>
            </div>
          </div>
          <button onClick={() => { logout(); navigate('/login'); }}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}>
            <LogOut size={14} /> Sign out
          </button>
        </div>
      </aside>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        <header style={{ background: 'white', borderBottom: '1px solid #E2E8F0', padding: '14px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: '14px', color: '#718096' }}>MedNavHeal / <strong style={{ color: '#2D3748' }}>{WEB_NAV.find(n => n.path === location.pathname)?.label || 'Patient Portal'}</strong></div>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative', padding: '4px' }} onClick={() => showToast('No new notifications')}>
              <Bell size={18} color="#718096" />
            </button>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#1E5C52', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: 'white' }}>PM</div>
          </div>
        </header>
        <main style={{ flex: 1, overflow: 'auto', padding: '24px' }}>
          <div style={{ maxWidth: '800px' }}>
            <Routes>
              <Route path="home" element={<PatientHome onNavigate={(tab) => navigate(`/patient/${tab}`)} />} />
              <Route path="appointments" element={<PatientAppointments />} />
              <Route path="records" element={<PatientRecords />} />
              <Route path="pharmacy" element={<PatientPharmacy />} />
              <Route path="bills" element={<PatientBills />} />
              <Route path="profile" element={<PatientProfile />} />
              <Route path="*" element={<Navigate to="/patient/home" replace />} />
            </Routes>
          </div>
        </main>
      </div>

      {toast && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: '#1E5C52', color: 'white', padding: '12px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, zIndex: 9999, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          {toast}
        </div>
      )}
    </div>
  );
}

export default function PatientApp() {
  const [viewMode, setViewMode] = useState<'mobile' | 'web'>('mobile');

  return (
    <div style={{ position: 'relative' }}>
      {/* Toggle button — always visible */}
      <div style={{
        position: 'fixed',
        top: '16px',
        right: '16px',
        zIndex: 9998,
        background: 'rgba(0,0,0,0.7)',
        borderRadius: '20px',
        padding: '4px',
        display: 'flex',
        gap: '2px',
        backdropFilter: 'blur(8px)',
      }}>
        <button onClick={() => setViewMode('mobile')}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '16px', border: 'none', background: viewMode === 'mobile' ? 'white' : 'transparent', color: viewMode === 'mobile' ? '#1E5C52' : 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
          <Smartphone size={13} /> Mobile
        </button>
        <button onClick={() => setViewMode('web')}
          style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '6px 12px', borderRadius: '16px', border: 'none', background: viewMode === 'web' ? 'white' : 'transparent', color: viewMode === 'web' ? '#1E5C52' : 'rgba(255,255,255,0.6)', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
          <Monitor size={13} /> Web
        </button>
      </div>

      {viewMode === 'mobile' ? (
        <MobileFrame>
          <></>
        </MobileFrame>
      ) : (
        <WebLayout>
          <></>
        </WebLayout>
      )}
    </div>
  );
}
