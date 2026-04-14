import React, { useState } from 'react';
import { AlertTriangle, MapPin, Phone, Truck, Plus } from 'lucide-react';
import { useApp } from '../context/AppContext';

const AMBULANCES = [
  { id: 'AMB-01', driver: 'Ramesh Kumar', status: 'dispatched', location: 'NH-8 near toll', battery: 85 },
  { id: 'AMB-02', driver: 'Suresh Yadav', status: 'available', location: 'Hospital bay', battery: 100 },
  { id: 'AMB-03', driver: 'Suresh Pillai', status: 'dispatched', location: 'Vasant Vihar', battery: 72 },
  { id: 'AMB-04', driver: 'Vinod Sharma', status: 'maintenance', location: 'Workshop', battery: 40 },
];

export default function Emergency() {
  const { emergencyCases, setEmergencyCases, showToast } = useApp();
  const [showNewCase, setShowNewCase] = useState(false);
  const [newCase, setNewCase] = useState({ caller: '', location: '', nature: '', severity: 'high' });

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
        <button className="btn btn-danger" onClick={() => setShowNewCase(true)}>
          <AlertTriangle size={16} /> Log emergency
        </button>
      </div>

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
                {ec.status === 'logged' && (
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
