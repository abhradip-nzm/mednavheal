import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, AlertTriangle, Video, FlaskConical,
  Pill, Utensils, CreditCard, Shield, FileText, Bell, BarChart3,
  Settings, Search, LogOut, ChevronDown
} from 'lucide-react';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { label: 'Dashboard', icon: LayoutDashboard, path: '/', section: 'Overview' },
  { label: 'OPD', icon: UserCheck, path: '/opd', section: 'Clinical' },
  { label: 'IPD', icon: Users, path: '/ipd', section: 'Clinical' },
  { label: 'Emergency', icon: AlertTriangle, path: '/emergency', section: 'Clinical' },
  { label: 'Teleconsultation', icon: Video, path: '/teleconsult', section: 'Clinical' },
  { label: 'Pharmacy', icon: Pill, path: '/pharmacy', section: 'Departments' },
  { label: 'Lab & Diagnostics', icon: FlaskConical, path: '/lab', section: 'Departments' },
  { label: 'Dietary & Kitchen', icon: Utensils, path: '/dietary', section: 'Departments' },
  { label: 'Billing & Finance', icon: CreditCard, path: '/billing', section: 'Finance' },
  { label: 'Insurance & Claims', icon: Shield, path: '/insurance', section: 'Finance' },
  { label: 'Medical Records', icon: FileText, path: '/records', section: 'Records' },
  { label: 'Notifications', icon: Bell, path: '/notifications', section: 'System' },
  { label: 'Analytics', icon: BarChart3, path: '/analytics', section: 'System' },
  { label: 'Admin & Config', icon: Settings, path: '/admin', section: 'System' },
];

const ROLES = ['admin', 'doctor', 'nurse', 'pharmacist', 'lab', 'front-desk', 'insurance', 'emergency', 'super-admin', 'investor'];

export default function Layout({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications, currentRole, setCurrentRole, toast } = useApp();
  const [showRoleMenu, setShowRoleMenu] = useState(false);
  const unread = notifications.filter(n => !n.read).length;

  const sections = NAV_ITEMS.reduce<string[]>((acc, n) => acc.includes(n.section) ? acc : [...acc, n.section], []);

  const currentPage = NAV_ITEMS.find(n => n.path === location.pathname)?.label || 'Dashboard';

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1>MedNavHeal</h1>
          <span>Hospital Management System</span>
        </div>
        <nav className="sidebar-nav">
          {sections.map(section => (
            <div key={section}>
              <div className="sidebar-section-label">{section}</div>
              {NAV_ITEMS.filter(n => n.section === section).map(item => (
                <div
                  key={item.path}
                  className={`sidebar-nav-item ${location.pathname === item.path ? 'active' : ''}`}
                  onClick={() => navigate(item.path)}
                >
                  <item.icon size={16} />
                  {item.label}
                  {item.path === '/notifications' && unread > 0 && (
                    <span style={{ marginLeft: 'auto', background: 'var(--status-danger-dot)', color: 'white', borderRadius: '10px', padding: '1px 7px', fontSize: '11px', fontWeight: 700 }}>{unread}</span>
                  )}
                </div>
              ))}
            </div>
          ))}
        </nav>
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setShowRoleMenu(!showRoleMenu)}
              style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '8px', color: '#FFFFFF', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit' }}
            >
              <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '11px', fontWeight: 700 }}>
                {currentRole.substring(0, 2).toUpperCase()}
              </div>
              <span style={{ flex: 1, textAlign: 'left' }}>{currentRole.replace('-', ' ')}</span>
              <ChevronDown size={14} />
            </button>
            {showRoleMenu && (
              <div style={{ position: 'absolute', bottom: '44px', left: 0, right: 0, background: '#FFFFFF', border: '1px solid var(--color-border)', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.15)', zIndex: 200 }}>
                {ROLES.map(r => (
                  <div key={r} onClick={() => { setCurrentRole(r); setShowRoleMenu(false); }}
                    style={{ padding: '8px 12px', fontSize: '13px', cursor: 'pointer', color: r === currentRole ? 'var(--color-primary)' : 'var(--color-text-primary)', background: r === currentRole ? 'var(--color-primary-light)' : 'transparent', fontWeight: r === currentRole ? 500 : 400 }}>
                    {r.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </aside>

      <div className="main-content">
        <header className="top-header">
          <div className="header-breadcrumb">
            MedNavHeal / <strong>{currentPage}</strong>
          </div>
          <div className="header-search-wrap">
            <Search size={16} />
            <input className="header-search" placeholder="Search patients, doctors..." />
          </div>
          <div className="header-actions">
            <button className="header-icon-btn" onClick={() => navigate('/notifications')}>
              <Bell size={16} />
              {unread > 0 && <span className="notification-dot" />}
            </button>
            <div className="header-avatar">{currentRole.substring(0, 2).toUpperCase()}</div>
          </div>
        </header>

        <main className="page-content">{children}</main>
      </div>

      {toast && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', background: 'var(--color-primary)', color: 'white', padding: '12px 20px', borderRadius: '8px', fontSize: '14px', fontWeight: 500, zIndex: 9999, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
          {toast}
        </div>
      )}
    </div>
  );
}
