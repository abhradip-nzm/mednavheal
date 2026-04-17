import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Users, UserCheck, AlertTriangle, Video, FlaskConical,
  Pill, Utensils, CreditCard, Shield, FileText, Bell, BarChart3,
  Settings, Search, LogOut, Zap,
} from 'lucide-react';
import { useApp, CREDENTIALS } from '../context/AppContext';

const NAV_ITEMS = [
  { label: 'Dashboard',          icon: LayoutDashboard, path: '/',             section: 'Overview' },
  { label: 'OPD',                icon: UserCheck,       path: '/opd',          section: 'Clinical' },
  { label: 'IPD',                icon: Users,           path: '/ipd',          section: 'Clinical' },
  { label: 'Emergency',          icon: AlertTriangle,   path: '/emergency',    section: 'Clinical' },
  { label: 'Teleconsultation',   icon: Video,           path: '/teleconsult',  section: 'Clinical' },
  { label: 'Pharmacy',           icon: Pill,            path: '/pharmacy',     section: 'Departments' },
  { label: 'Lab & Diagnostics',  icon: FlaskConical,    path: '/lab',          section: 'Departments' },
  { label: 'Dietary & Kitchen',  icon: Utensils,        path: '/dietary',      section: 'Departments' },
  { label: 'Billing & Finance',  icon: CreditCard,      path: '/billing',      section: 'Finance' },
  { label: 'Insurance & Claims', icon: Shield,          path: '/insurance',    section: 'Finance' },
  { label: 'Medical Records',    icon: FileText,        path: '/records',      section: 'Records' },
  { label: 'Notifications',      icon: Bell,            path: '/notifications',section: 'System' },
  { label: 'Analytics',          icon: BarChart3,       path: '/analytics',    section: 'System' },
  { label: 'Admin & Config',     icon: Settings,        path: '/admin',        section: 'System' },
  { label: 'Smart Features',     icon: Zap,             path: '/smart',        section: 'System' },
];

// Paths accessible per role
const ROLE_PATHS: Record<string, string[]> = {
  admin:        ['/', '/opd', '/ipd', '/emergency', '/teleconsult', '/pharmacy', '/lab', '/dietary', '/billing', '/insurance', '/records', '/notifications', '/analytics', '/admin', '/smart'],
  doctor:       ['/', '/opd', '/ipd', '/teleconsult', '/records', '/notifications'],
  nurse:        ['/', '/ipd', '/dietary', '/notifications'],
  pharmacist:   ['/', '/pharmacy', '/notifications'],
  lab:          ['/', '/lab', '/notifications'],
  'front-desk': ['/', '/opd', '/ipd', '/billing', '/notifications'],
  insurance:    ['/', '/insurance', '/billing', '/notifications'],
  emergency:    ['/', '/emergency', '/notifications'],
  'super-admin':['/', '/analytics', '/admin', '/notifications'],
  investor:     ['/', '/analytics', '/notifications'],
};

export default function Layout({ children }: { children?: React.ReactNode }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { notifications, currentRole, logout, toast } = useApp();
  const unread = notifications.filter(n => !n.read).length;

  const cred = CREDENTIALS.find(c => c.role === currentRole);
  const allowedPaths = ROLE_PATHS[currentRole] || ROLE_PATHS.admin;
  const visibleNav = NAV_ITEMS.filter(n => allowedPaths.includes(n.path));
  const sections = visibleNav.reduce<string[]>((acc, n) => acc.includes(n.section) ? acc : [...acc, n.section], []);
  const currentPage = NAV_ITEMS.find(n => n.path === location.pathname)?.label || 'Dashboard';

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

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
              {visibleNav.filter(n => n.section === section).map(item => (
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

        {/* User info + logout */}
        <div style={{ padding: '12px 16px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '8px 10px', background: 'rgba(255,255,255,0.06)', borderRadius: '8px', marginBottom: '8px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, color: '#FFFFFF', flexShrink: 0 }}>
              {(cred?.name || currentRole).substring(0, 2).toUpperCase()}
            </div>
            <div style={{ flex: 1, overflow: 'hidden' }}>
              <div style={{ fontSize: '13px', fontWeight: 500, color: '#FFFFFF', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cred?.name || currentRole}</div>
              <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)' }}>{cred?.display || currentRole} · {cred?.dept}</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 10px', background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '8px', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', fontSize: '13px', fontFamily: 'inherit', transition: 'all 0.15s' }}
            onMouseEnter={e => { (e.currentTarget as HTMLButtonElement).style.background = 'rgba(255,255,255,0.08)'; (e.currentTarget as HTMLButtonElement).style.color = '#fff'; }}
            onMouseLeave={e => { (e.currentTarget as HTMLButtonElement).style.background = 'transparent'; (e.currentTarget as HTMLButtonElement).style.color = 'rgba(255,255,255,0.65)'; }}
          >
            <LogOut size={14} /> Sign out
          </button>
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
            <div className="header-avatar">{(cred?.name || currentRole).substring(0, 2).toUpperCase()}</div>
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
