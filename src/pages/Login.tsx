import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useApp, CREDENTIALS } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useApp();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) { setError('Please enter username and password'); return; }
    setLoading(true);
    setTimeout(() => {
      const ok = login(username, password);
      if (ok) {
        navigate('/');
      } else {
        setError('Invalid username or password. Use credentials from the panel.');
        setLoading(false);
      }
    }, 500);
  };

  const quickLogin = (cred: typeof CREDENTIALS[0]) => {
    setUsername(cred.username);
    setPassword(cred.password);
    setError('');
  };

  const visibleCreds = showAll ? CREDENTIALS : CREDENTIALS.slice(0, 6);

  return (
    <div style={{ minHeight: '100vh', background: 'var(--color-bg-page)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '32px' }}>
        <div style={{ width: '52px', height: '52px', background: 'var(--color-primary)', borderRadius: '14px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '24px', fontWeight: 700, color: 'white', flexShrink: 0 }}>M</div>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: 700, color: 'var(--color-text-primary)', lineHeight: 1.2 }}>MedNavHeal</h1>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', fontWeight: 400 }}>Hospital Management System — City Hospital, Noida</p>
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: '980px', display: 'grid', gridTemplateColumns: '360px 1fr', gap: '24px', alignItems: 'start' }}>
        {/* Left — Login form */}
        <div className="card" style={{ padding: '32px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 700, marginBottom: '4px' }}>Sign in</h2>
          <p style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginBottom: '28px' }}>Enter your credentials to access your workspace.</p>

          <form onSubmit={handleLogin}>
            <div className="form-group">
              <label className="form-label">Username</label>
              <input
                className="form-input"
                type="text"
                placeholder="e.g. admin, doctor, nurse…"
                value={username}
                autoFocus
                onChange={e => { setUsername(e.target.value); setError(''); }}
              />
            </div>
            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label className="form-label">Password</label>
              <input
                className="form-input"
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={e => { setPassword(e.target.value); setError(''); }}
              />
            </div>

            {error && (
              <div className="alert alert-danger" style={{ marginBottom: '16px', fontSize: '13px', padding: '10px 14px' }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', justifyContent: 'center', height: '42px', fontSize: '15px' }}
              disabled={loading}
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          {username && (
            <div style={{ marginTop: '16px', padding: '10px 14px', background: 'var(--color-primary-light)', borderRadius: '8px', fontSize: '12px', color: 'var(--color-primary)' }}>
              Ready to sign in as <strong>{CREDENTIALS.find(c => c.username === username)?.display || username}</strong>
            </div>
          )}
        </div>

        {/* Right — Demo credentials */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
            <h3 style={{ fontSize: '15px', fontWeight: 600 }}>Demo credentials</h3>
            <span style={{ fontSize: '11px', background: 'var(--status-info-bg)', color: 'var(--status-info-text)', padding: '2px 8px', borderRadius: '10px' }}>Prototype</span>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '16px' }}>Click any role card to auto-fill credentials, then sign in.</p>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            {visibleCreds.map(cred => (
              <div
                key={cred.role}
                onClick={() => quickLogin(cred)}
                style={{
                  padding: '12px 14px',
                  border: `1px solid ${username === cred.username ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderLeft: `3px solid ${username === cred.username ? 'var(--color-primary)' : 'var(--color-border)'}`,
                  borderRadius: '8px',
                  cursor: 'pointer',
                  background: username === cred.username ? 'var(--color-primary-light)' : 'white',
                  transition: 'all 0.15s',
                }}
                onMouseEnter={e => { if (username !== cred.username) (e.currentTarget as HTMLDivElement).style.background = 'var(--color-bg-hover)'; }}
                onMouseLeave={e => { if (username !== cred.username) (e.currentTarget as HTMLDivElement).style.background = 'white'; }}
              >
                <div style={{ fontWeight: 600, fontSize: '13px', color: username === cred.username ? 'var(--color-primary)' : 'var(--color-text-primary)', marginBottom: '3px' }}>
                  {cred.display}
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginBottom: '2px' }}>
                  <span style={{ fontFamily: 'monospace', background: 'var(--color-bg-page)', padding: '1px 5px', borderRadius: '3px' }}>{cred.username}</span>
                  {' / '}
                  <span style={{ fontFamily: 'monospace', background: 'var(--color-bg-page)', padding: '1px 5px', borderRadius: '3px' }}>{cred.password}</span>
                </div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{cred.name} · {cred.dept}</div>
              </div>
            ))}
          </div>

          {CREDENTIALS.length > 6 && (
            <button
              onClick={() => setShowAll(v => !v)}
              className="btn btn-ghost btn-sm"
              style={{ marginTop: '12px', width: '100%', justifyContent: 'center' }}
            >
              {showAll ? 'Show fewer' : `Show ${CREDENTIALS.length - 6} more roles`}
            </button>
          )}
        </div>
      </div>

      <p style={{ marginTop: '24px', fontSize: '12px', color: 'var(--color-text-tertiary)' }}>
        MedNavHeal HMS Prototype · All data is simulated
      </p>
    </div>
  );
}
