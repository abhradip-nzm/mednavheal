import React, { useState } from 'react';
import { Shield, Plus, FileText, CheckCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { PATIENTS } from '../data/mockData';

export default function Insurance() {
  const { claims, setClaims, showToast, currentRole } = useApp();
  const canManage = currentRole === 'admin' || currentRole === 'insurance';
  const [activeTab, setActiveTab] = useState('claims');
  const [showPreAuthModal, setShowPreAuthModal] = useState(false);
  const [selectedClaim, setSelectedClaim] = useState<any>(null);
  const [showClaimDetail, setShowClaimDetail] = useState(false);

  const statusLabel: any = { 'pre-auth-pending': 'Pre-auth pending', 'submitted': 'Submitted', 'query-raised': 'Query raised', 'approved': 'Approved', 'settled': 'Settled', 'rejected': 'Rejected' };
  const statusClass: any = { 'pre-auth-pending': 'warning', 'submitted': 'info', 'query-raised': 'danger', 'approved': 'success', 'settled': 'success', 'rejected': 'danger' };

  const handleUpdateClaim = (id: string, status: string) => {
    setClaims(c => c.map(x => x.id === id ? { ...x, status } : x));
    const msgs: any = {
      'submitted': 'Claim submitted to insurer. Patient notified.',
      'approved': 'Claim approved. Billing updated.',
      'settled': 'Settlement recorded. Patient balance updated.',
      'query-raised': 'Query documented. Awaiting additional documents.',
    };
    showToast(msgs[status] || 'Claim status updated.');
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Insurance & Claims</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Pre-authorization, claim preparation, and settlement tracking</p>
        </div>
        {canManage && <button className="btn btn-primary" onClick={() => setShowPreAuthModal(true)}><Plus size={16} /> New pre-auth request</button>}
        {!canManage && <span className="status-badge info">View only</span>}
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Pre-auth pending', value: claims.filter(c => c.status === 'pre-auth-pending').length, color: 'warning' },
          { label: 'Claims submitted', value: claims.filter(c => c.status === 'submitted').length, color: 'info' },
          { label: 'Queries raised', value: claims.filter(c => c.status === 'query-raised').length, color: 'danger' },
          { label: 'Approved / settled', value: claims.filter(c => c.status === 'approved' || c.status === 'settled').length, color: 'success' },
        ].map((m, i) => (
          <div key={i} className="metric-card" style={{ borderLeftColor: `var(--status-${m.color}-dot)` }}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['claims', 'pre-auth', 'settlement'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'claims' && (
        <div>
          {claims.map(claim => (
            <div key={claim.id} className="card" style={{ marginBottom: '12px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '10px' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{claim.patient} <span style={{ fontWeight: 400, color: 'var(--color-text-secondary)', fontSize: '13px' }}>— {claim.insurer}</span></div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Policy: {claim.policyNo} · Admitted: {claim.admission} · {claim.diagnosis}</div>
                </div>
                <div className="flex gap-sm items-center">
                  <span style={{ fontWeight: 700, fontSize: '15px' }}>₹{claim.claimAmt.toLocaleString()}</span>
                  <span className={`status-badge ${statusClass[claim.status]}`}>{statusLabel[claim.status]}</span>
                </div>
              </div>

              {/* Progress steps */}
              <div style={{ display: 'flex', gap: '4px', marginBottom: '12px', alignItems: 'center', overflowX: 'auto' }}>
                {['Pre-auth', 'Admitted', 'Claim prepared', 'Submitted', 'Under review', 'Settled'].map((step, i) => {
                  const stepIndex = ['pre-auth-pending', 'submitted', 'submitted', 'submitted', 'query-raised', 'approved'].indexOf(claim.status);
                  const isActive = i <= (claim.status === 'pre-auth-pending' ? 0 : claim.status === 'submitted' ? 3 : claim.status === 'query-raised' ? 4 : claim.status === 'approved' || claim.status === 'settled' ? 5 : 2);
                  return (
                    <React.Fragment key={step}>
                      <span style={{ fontSize: '11px', padding: '2px 8px', borderRadius: '12px', whiteSpace: 'nowrap', background: isActive ? 'var(--color-primary-light)' : 'var(--color-bg-page)', color: isActive ? 'var(--color-primary)' : 'var(--color-text-tertiary)', fontWeight: isActive ? 500 : 400 }}>{step}</span>
                      {i < 5 && <span style={{ color: 'var(--color-border)', fontSize: '12px' }}>›</span>}
                    </React.Fragment>
                  );
                })}
              </div>

              <div className="flex gap-sm">
                {canManage && claim.status === 'pre-auth-pending' && <button className="btn btn-primary btn-sm" onClick={() => handleUpdateClaim(claim.id, 'submitted')}>Submit pre-auth to insurer</button>}
                {canManage && claim.status === 'submitted' && <button className="btn btn-secondary btn-sm" onClick={() => handleUpdateClaim(claim.id, 'approved')}>Mark approved</button>}
                {canManage && claim.status === 'submitted' && <button className="btn btn-ghost btn-sm" onClick={() => handleUpdateClaim(claim.id, 'query-raised')}>Log query from insurer</button>}
                {canManage && claim.status === 'query-raised' && <button className="btn btn-primary btn-sm" onClick={() => { showToast('Additional documents uploaded. Resubmitted.'); handleUpdateClaim(claim.id, 'submitted'); }}>Respond to query & resubmit</button>}
                {canManage && claim.status === 'approved' && <button className="btn btn-primary btn-sm" onClick={() => handleUpdateClaim(claim.id, 'settled')}>Record settlement</button>}
                {claim.status === 'settled' && <span className="status-badge success"><CheckCircle size={12} /> Settled</span>}
                <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedClaim(claim); setShowClaimDetail(true); }}><FileText size={14} /> View details</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'pre-auth' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Pre-authorization tracker</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Patient</th><th>Insurer</th><th>Policy</th><th>Diagnosis</th><th>Claim amount</th><th>Pre-auth status</th></tr></thead>
              <tbody>
                {claims.map(c => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.patient}</td>
                    <td>{c.insurer}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{c.policyNo}</td>
                    <td>{c.diagnosis}</td>
                    <td style={{ fontWeight: 600 }}>₹{c.claimAmt.toLocaleString()}</td>
                    <td><span className={`status-badge ${c.preAuth === 'approved' ? 'success' : c.preAuth === 'rejected' ? 'danger' : 'warning'}`}>{c.preAuth}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'settlement' && (
        <div>
          <div className="info-strip">Settled claims are reconciled with the billing module automatically. Remaining patient balance is updated in real time.</div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Patient</th><th>Insurer</th><th>Claim amount</th><th>Settled amount</th><th>Patient balance</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { patient: 'Mohammed Irfan', insurer: 'New India', claimed: 32000, settled: 28000, balance: 4000, status: 'partial' },
                    { patient: 'Lakshmi Nair', insurer: 'LIC Health', claimed: 45000, settled: 45000, balance: 0, status: 'full' },
                  ].map((s, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500 }}>{s.patient}</td>
                      <td>{s.insurer}</td>
                      <td>₹{s.claimed.toLocaleString()}</td>
                      <td style={{ color: 'var(--status-success-text)', fontWeight: 600 }}>₹{s.settled.toLocaleString()}</td>
                      <td style={{ color: s.balance > 0 ? 'var(--status-danger-text)' : 'var(--status-success-text)', fontWeight: 600 }}>₹{s.balance.toLocaleString()}</td>
                      <td><span className={`status-badge ${s.status === 'full' ? 'success' : 'warning'}`}>{s.status === 'full' ? 'Fully settled' : 'Partially settled'}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {showPreAuthModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">New pre-authorization request</span>
              <button className="modal-close" onClick={() => setShowPreAuthModal(false)}>✕</button>
            </div>
            <div className="form-group"><label className="form-label">Patient *</label>
              <select className="form-select"><option>Select patient</option>{PATIENTS.filter(p => p.insurance).map(p => <option key={p.id}>{p.name} — {p.insurer}</option>)}</select>
            </div>
            <div className="two-col">
              <div className="form-group"><label className="form-label">Insurance company</label><input className="form-input" placeholder="Insurer name" /></div>
              <div className="form-group"><label className="form-label">Policy number</label><input className="form-input" placeholder="Policy / TPA ID" /></div>
            </div>
            <div className="form-group"><label className="form-label">Primary diagnosis</label><input className="form-input" placeholder="ICD-10 code or diagnosis name" /></div>
            <div className="form-group"><label className="form-label">Planned treatment</label><textarea className="form-textarea" rows={2} placeholder="Treatment plan, procedures, expected duration..." /></div>
            <div className="form-group"><label className="form-label">Estimated claim amount (₹)</label><input type="number" className="form-input" placeholder="0" /></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowPreAuthModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Pre-auth request submitted to insurer.'); setShowPreAuthModal(false); }}>Submit to insurer</button>
            </div>
          </div>
        </div>
      )}

      {showClaimDetail && selectedClaim && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Claim details — {selectedClaim.patient}</span>
              <button className="modal-close" onClick={() => setShowClaimDetail(false)}>✕</button>
            </div>
            <div className="grid grid-2" style={{ marginBottom: '16px' }}>
              {[
                { label: 'Insurer', value: selectedClaim.insurer },
                { label: 'Policy no.', value: selectedClaim.policyNo },
                { label: 'Admission date', value: selectedClaim.admission },
                { label: 'Claim type', value: selectedClaim.type },
                { label: 'Diagnosis', value: selectedClaim.diagnosis },
                { label: 'Claim amount', value: `₹${selectedClaim.claimAmt.toLocaleString()}` },
              ].map((m, i) => (
                <div key={i}><div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{m.label}</div><div style={{ fontWeight: 500 }}>{m.value}</div></div>
              ))}
            </div>
            <div className="form-group">
              <label className="form-label">Insurer communication log</label>
              <div style={{ border: '1px solid var(--color-border)', borderRadius: '8px', padding: '12px', maxHeight: '150px', overflowY: 'auto', fontSize: '13px' }}>
                <div style={{ color: 'var(--color-text-secondary)', marginBottom: '6px' }}>Apr 13, 10:00 — Pre-auth submitted with diagnosis and treatment plan</div>
                <div style={{ color: 'var(--color-text-secondary)' }}>Apr 13, 15:30 — Pre-authorization {selectedClaim.preAuth} by {selectedClaim.insurer}</div>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowClaimDetail(false)}>Close</button>
              <button className="btn btn-primary" onClick={() => { showToast('Claim package downloaded'); }}><FileText size={16} /> Download claim package</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
