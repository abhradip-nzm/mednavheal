import React, { useState, useEffect } from 'react';
import { AlertTriangle, MapPin, Truck, Zap, Clock, CheckCircle, Bell } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AMBULANCES = [
  { id: 'AMB-01', driver: 'Ramesh Kumar', status: 'dispatched', location: 'NH-8 near toll', battery: 85 },
  { id: 'AMB-02', driver: 'Suresh Yadav', status: 'available', location: 'Hospital bay', battery: 100 },
  { id: 'AMB-03', driver: 'Suresh Pillai', status: 'dispatched', location: 'Vasant Vihar', battery: 72 },
  { id: 'AMB-04', driver: 'Vinod Sharma', status: 'maintenance', location: 'Workshop', battery: 40 },
];

export default function Emergency() {
  const { emergencyCases, setEmergencyCases, showToast, currentRole } = useApp();
  const canManage = currentRole === 'admin' || currentRole === 'emergency';
  const canDispatch = canManage;
  const canLog = canManage;
  const [showNewCase, setShowNewCase] = useState(false);
  const [newCase, setNewCase] = useState({ caller: '', location: '', nature: '', severity: 'high' });
  const [triageEta, setTriageEta] = useState(7);
  const [triageTeamReady, setTriageTeamReady] = useState<string[]>([]);
  const [triageDismissed, setTriageDismissed] = useState(false);

  useEffect(() => {
    const etaTimer = setInterval(() => setTriageEta(e => Math.max(0, e - 1)), 12000);
    const teamTimers = [
      setTimeout(() => setTriageTeamReady(t => [...t, 'Dr. Kapoor (Cardiology)']), 3000),
      setTimeout(() => setTriageTeamReady(t => [...t, 'Sister Patel (Duty Nurse)']), 6000),
      setTimeout(() => setTriageTeamReady(t => [...t, 'Bay 2 prepared · Crash cart ready']), 9000),
    ];
    return () => { clearInterval(etaTimer); teamTimers.forEach(clearTimeout); };
  }, []);

  const handleLog = () => {
    const ec = { id: `EM00${emergencyCases.length + 1}`, patient: newCase.caller || 'Unknown caller', source: 'phone', location: newCase.location, nature: newCase.nature, severity: newCase.severity, logged: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }), eta: 'TBD', ambulance: '', status: 'logged', crew: '' };
    setEmergencyCases(c => [...c, ec]);
    setShowNewCase(false);
    showToast('Emergency logged. Doctor and nursing team notified simultaneously.');
    setNewCase({ caller: '', location: '', nature: '', severity: 'high' });
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Emergency & ambulance dispatch</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Real-time emergency management — every second matters</p>
        </div>
        {canLog && (
          <button className="btn btn-danger" onClick={() => setShowNewCase(true)}>
            <AlertTriangle size={16} /> Log emergency
          </button>
        )}
        {!canManage && (
          <span className="status-badge info">View only</span>
        )}
      </div>

      {/* Smart Triage — Pre-arrival alert */}
      {!triageDismissed && (
        <div style={{ background: '#1A202C', border: '1px solid #FC8181', borderRadius: '12px', padding: '16px', marginBottom: '20px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'linear-gradient(90deg, #E53E3E, #F6AD55)', borderRadius: '12px 12px 0 0' }} />
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', background: '#E53E3E20', border: '2px solid #E53E3E', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, animation: 'pulse 1s infinite' }}>
              <AlertTriangle size={18} color="#FC8181" />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ background: '#E53E3E', color: 'white', fontSize: '10px', fontWeight: 700, padding: '2px 8px', borderRadius: '10px', letterSpacing: '0.5px' }}>SMART TRIAGE — PRE-ARRIVAL ALERT</span>
                <Zap size={12} color="#F6AD55" />
              </div>
              <div style={{ fontSize: '15px', fontWeight: 700, color: 'white', marginBottom: '3px' }}>45M · Chest pain + diaphoresis — Possible STEMI</div>
              <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.6)', display: 'flex', gap: '16px', marginBottom: '12px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={11} /> NH-8 near toll · AMB-01</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', color: triageEta <= 2 ? '#F6AD55' : 'rgba(255,255,255,0.6)' }}>
                  <Clock size={11} /> ETA: {triageEta} min {triageEta <= 2 ? '— ARRIVING SOON' : ''}
                </span>
              </div>
              <div style={{ fontSize: '11px', fontWeight: 700, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '6px' }}>Team preparation status</div>
              {triageTeamReady.length === 0 ? (
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.4)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid #F6AD55', borderTopColor: 'transparent', animation: 'spin 0.8s linear infinite' }} />
                  Notifying on-duty team...
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  {triageTeamReady.map((item, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '5px', background: 'rgba(72,187,120,0.15)', border: '1px solid rgba(72,187,120,0.3)', borderRadius: '6px', padding: '3px 9px', fontSize: '11px', color: '#48BB78', fontWeight: 500 }}>
                      <CheckCircle size={10} /> {item}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <button onClick={() => setTriageDismissed(true)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', padding: '6px', borderRadius: '6px', fontSize: '13px', fontFamily: 'inherit', flexShrink: 0 }}>✕</button>
          </div>
          <style>{`@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.5} } @keyframes spin { to{transform:rotate(360deg)} }`}</style>
        </div>
      )}

      {emergencyCases.filter(e => e.severity === 'critical').length > 0 && (
        <div className="alert alert-danger">
          <AlertTriangle size={16} />
          <strong>{emergencyCases.filter(e => e.severity === 'critical').length} critical emergency active</strong> — Immediate attention required
        </div>
      )}

      <div className="grid grid-2" style={{ marginBottom: '24px' }}>
        <div>
          <h2 className="section-title">Active emergencies</h2>
          {emergencyCases.map(ec => (
            <div key={ec.id} className="card" style={{ marginBottom: '12px', borderLeft: `3px solid ${ec.severity === 'critical' ? 'var(--status-danger-dot)' : 'var(--status-warning-dot)'}` }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '10px' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{ec.patient}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Logged {ec.logged} · via {ec.source}</div>
                </div>
                <span className={`status-badge ${ec.severity === 'critical' ? 'danger' : 'warning'}`}>{ec.severity}</span>
              </div>
              <div style={{ fontSize: '13px', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <span><MapPin size={12} style={{ display: 'inline' }} /> {ec.location}</span>
                  <span style={{ color: 'var(--color-text-secondary)' }}>{ec.nature}</span>
                </div>
              </div>
              <div className="flex gap-sm">
                {ec.status === 'incoming' && (
                  <>
                    <span className="status-badge info">ETA: {ec.eta} · {ec.ambulance}</span>
                    <button className="btn btn-secondary btn-sm" onClick={() => showToast('Preliminary update sent to doctor & nursing')}>Send prelim report</button>
                  </>
                )}
                {ec.status === 'in-treatment' && <span className="status-badge warning">In treatment — Dr. on duty</span>}
                {ec.status === 'logged' && canDispatch && (
                  <select className="form-select" style={{ height: '30px', fontSize: '12px', width: 'auto' }} onChange={e => {
                    const amb = AMBULANCES.find(a => a.id === e.target.value);
                    if (amb) {
                      setEmergencyCases(cases => cases.map(c => c.id === ec.id ? { ...c, status: 'incoming', ambulance: amb.id, eta: '8 min' } : c));
                      showToast(`Ambulance ${amb.id} dispatched. Doctor & nursing notified.`);
                    }
                  }}>
                    <option value="">Dispatch ambulance...</option>
                    {AMBULANCES.filter(a => a.status === 'available').map(a => <option key={a.id} value={a.id}>{a.id} — {a.driver}</option>)}
                  </select>
                )}
                <button className="btn btn-primary btn-sm" onClick={() => { setEmergencyCases(cases => cases.map(c => c.id === ec.id ? { ...c, status: 'in-treatment' } : c)); showToast('Patient arrival logged. Vitals screen open for nurse.'); }}>Log arrival</button>
                <button className="btn btn-ghost btn-sm" onClick={() => { setEmergencyCases(cases => cases.filter(c => c.id !== ec.id)); showToast('Case closed — admitted to IPD'); }}>Close case</button>
              </div>
            </div>
          ))}
          {emergencyCases.length === 0 && (
            <div className="card"><div className="empty-state"><AlertTriangle /><p>No active emergencies</p></div></div>
          )}
        </div>

        <div>
          <h2 className="section-title">Ambulance fleet</h2>
          {AMBULANCES.map(amb => (
            <div key={amb.id} className="card" style={{ marginBottom: '12px' }}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-md">
                  <div style={{ width: '40px', height: '40px', background: 'var(--color-primary-light)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Truck size={20} style={{ color: 'var(--color-primary)' }} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{amb.id}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{amb.driver} · {amb.location}</div>
                  </div>
                </div>
                <span className={`status-badge ${amb.status === 'available' ? 'success' : amb.status === 'dispatched' ? 'warning' : 'neutral'}`}>{amb.status}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency bay status */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Emergency bay status</span>
        </div>
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {['Bay 1 — Occupied (trauma)', 'Bay 2 — In use (cardiac)', 'Bay 3 — Available', 'Bay 4 — Available', 'Trauma room — Available', 'Resus room — On standby'].map((bay, i) => (
            <div key={i} style={{ padding: '10px 16px', border: '1px solid var(--color-border)', borderRadius: '8px', fontSize: '13px', background: bay.includes('Occupied') || bay.includes('In use') ? 'var(--status-warning-bg)' : bay.includes('standby') ? 'var(--status-danger-bg)' : 'var(--status-success-bg)', color: bay.includes('Occupied') || bay.includes('In use') ? 'var(--status-warning-text)' : bay.includes('standby') ? 'var(--status-danger-text)' : 'var(--status-success-text)' }}>
              {bay}
            </div>
          ))}
        </div>
      </div>

      {/* New case modal */}
      {showNewCase && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Log new emergency</span>
              <button className="modal-close" onClick={() => setShowNewCase(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Caller / patient name</label>
              <input className="form-input" placeholder="Name or Unknown" value={newCase.caller} onChange={e => setNewCase({ ...newCase, caller: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Location *</label>
              <input className="form-input" placeholder="Address or landmark" value={newCase.location} onChange={e => setNewCase({ ...newCase, location: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Nature of emergency *</label>
              <textarea className="form-textarea" rows={2} placeholder="Describe the emergency..." value={newCase.nature} onChange={e => setNewCase({ ...newCase, nature: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Severity</label>
              <select className="form-select" value={newCase.severity} onChange={e => setNewCase({ ...newCase, severity: e.target.value })}>
                <option value="critical">Critical — life threatening</option>
                <option value="high">High — urgent care needed</option>
                <option value="medium">Medium — needs prompt attention</option>
              </select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowNewCase(false)}>Cancel</button>
              <button className="btn btn-danger" onClick={handleLog}><AlertTriangle size={16} /> Log & alert team</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
