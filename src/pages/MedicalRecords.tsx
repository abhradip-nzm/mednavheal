import React, { useState } from 'react';
import { FileText, Upload, Download, Search, Share2 } from 'lucide-react';
import { PATIENTS, PRESCRIPTIONS, LAB_ORDERS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function MedicalRecords() {
  const { showToast, currentRole } = useApp();
  const canUpload = currentRole === 'admin' || currentRole === 'doctor' || currentRole === 'lab';
  const [activeTab, setActiveTab] = useState('patients');
  const [search, setSearch] = useState('');
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showPatientRecord, setShowPatientRecord] = useState(false);

  const filtered = PATIENTS.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase()) ||
    p.id.toLowerCase().includes(search.toLowerCase()) ||
    p.phone.includes(search)
  );

  const patientPrescriptions = selectedPatient ? PRESCRIPTIONS.filter(rx => rx.patientId === selectedPatient.id) : [];
  const patientLabs = selectedPatient ? LAB_ORDERS.filter(lo => lo.patientId === selectedPatient.id) : [];

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Medical Records</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Patient health records, document management, and FHIR export</p>
        </div>
        {canUpload && <button className="btn btn-secondary" onClick={() => showToast('Document upload dialog opened')}><Upload size={16} /> Upload document</button>}
        {!canUpload && <span className="status-badge info">View only</span>}
      </div>

      <div className="tabs">
        {['patients', 'documents', 'access-log'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'patients' && (
        <div>
          <div className="search-bar" style={{ marginBottom: '16px', width: '100%', maxWidth: '400px' }}>
            <Search size={16} />
            <input placeholder="Search patients by name, ID, or phone..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Patient ID</th><th>Name</th><th>Age/Gender</th><th>Blood</th><th>Last visit</th><th>Records</th><th>Action</th></tr></thead>
                <tbody>
                  {filtered.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{p.id}</td>
                      <td style={{ fontWeight: 500 }}>{p.name}</td>
                      <td>{p.age}y / {p.gender}</td>
                      <td><span style={{ background: 'var(--status-danger-bg)', color: 'var(--status-danger-text)', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 500 }}>{p.blood}</span></td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>2026-04-14</td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{PRESCRIPTIONS.filter(rx => rx.patientId === p.id).length} Rx · {LAB_ORDERS.filter(lo => lo.patientId === p.id).length} labs</td>
                      <td>
                        <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedPatient(p); setShowPatientRecord(true); }}>Open record</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Uploaded documents</span>
            <button className="btn btn-primary btn-sm" onClick={() => showToast('Upload dialog opened')}><Upload size={14} /> Upload</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Document</th><th>Patient</th><th>Type</th><th>Uploaded</th><th>Uploaded by</th><th>Actions</th></tr></thead>
              <tbody>
                {[
                  { doc: 'Discharge_Summary_Apr09.pdf', patient: 'Rahul Sharma', type: 'Discharge summary', date: '2026-04-09', by: 'Dr. Anil Kapoor' },
                  { doc: 'Lab_Report_CBC_Apr14.pdf', patient: 'Arjun Patel', type: 'Lab report', date: '2026-04-14', by: 'Rajan Verma' },
                  { doc: 'OldRecords_ExternalHospital.pdf', patient: 'Lakshmi Nair', type: 'External record', date: '2026-04-12', by: 'Patient upload' },
                  { doc: 'XRay_Chest_Apr13.jpg', patient: 'Mohammed Irfan', type: 'Imaging', date: '2026-04-13', by: 'Rajan Verma' },
                ].map((d, i) => (
                  <tr key={i}>
                    <td><FileText size={14} style={{ display: 'inline', marginRight: '6px', color: 'var(--color-primary)' }} />{d.doc}</td>
                    <td style={{ fontWeight: 500 }}>{d.patient}</td>
                    <td><span className="status-badge neutral">{d.type}</span></td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{d.date}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{d.by}</td>
                    <td>
                      <div className="flex gap-sm">
                        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Document downloaded')}><Download size={14} /></button>
                        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Share link generated')}><Share2 size={14} /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'access-log' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Record access audit log</span>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Timestamp</th><th>User</th><th>Role</th><th>Patient</th><th>Action</th><th>IP</th></tr></thead>
              <tbody>
                {[
                  { time: '2026-04-14 11:05', user: 'Dr. Anil Kapoor', role: 'Doctor', patient: 'Arjun Patel', action: 'Viewed full record', ip: '192.168.1.45' },
                  { time: '2026-04-14 10:48', user: 'Sachin Nair', role: 'Pharmacist', patient: 'Priya Mehta', action: 'Viewed prescription history', ip: '192.168.1.22' },
                  { time: '2026-04-14 10:30', user: 'Sister Anjali', role: 'Nurse', patient: 'Rahul Sharma', action: 'Viewed care plan', ip: '192.168.1.38' },
                  { time: '2026-04-14 09:15', user: 'Ajay Sharma', role: 'Insurance', patient: 'Mohammed Irfan', action: 'Viewed claim documents', ip: '192.168.1.61' },
                ].map((l, i) => (
                  <tr key={i}>
                    <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{l.time}</td>
                    <td style={{ fontWeight: 500 }}>{l.user}</td>
                    <td><span className="status-badge neutral">{l.role}</span></td>
                    <td>{l.patient}</td>
                    <td>{l.action}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{l.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Patient Record Modal */}
      {showPatientRecord && selectedPatient && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Patient record — {selectedPatient.name}</span>
              <button className="modal-close" onClick={() => setShowPatientRecord(false)}>✕</button>
            </div>
            <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', flexWrap: 'wrap' }}>
              {[{ l: 'Patient ID', v: selectedPatient.id }, { l: 'Age/Gender', v: `${selectedPatient.age}y / ${selectedPatient.gender}` }, { l: 'Blood group', v: selectedPatient.blood }, { l: 'Phone', v: selectedPatient.phone }, { l: 'Address', v: selectedPatient.address }, { l: 'Insurance', v: selectedPatient.insurance ? selectedPatient.insurer : 'Self-pay' }].map((m, i) => (
                <div key={i}><div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{m.l}</div><div style={{ fontWeight: 500 }}>{m.v}</div></div>
              ))}
            </div>
            <div className="divider" />
            <div style={{ marginBottom: '16px' }}>
              <div className="section-title" style={{ fontSize: '15px', marginBottom: '10px' }}>Prescriptions ({patientPrescriptions.length})</div>
              {patientPrescriptions.length > 0 ? patientPrescriptions.map(rx => (
                <div key={rx.id} style={{ padding: '10px', border: '1px solid var(--color-border)', borderRadius: '8px', marginBottom: '8px' }}>
                  <div className="flex items-center justify-between">
                    <div><strong>{rx.diagnosis}</strong> — <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{rx.doctor} · {rx.date}</span></div>
                    <span className={`status-badge ${rx.status === 'dispensed' ? 'success' : 'warning'}`}>{rx.status}</span>
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '4px' }}>{rx.drugs.map(d => `${d.name} ${d.dose}`).join(' · ')}</div>
                </div>
              )) : <p style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>No prescriptions on record</p>}
            </div>
            <div>
              <div className="section-title" style={{ fontSize: '15px', marginBottom: '10px' }}>Lab orders ({patientLabs.length})</div>
              {patientLabs.length > 0 ? patientLabs.map(lo => (
                <div key={lo.id} style={{ padding: '10px', border: '1px solid var(--color-border)', borderRadius: '8px', marginBottom: '8px' }}>
                  <div className="flex items-center justify-between">
                    <div><strong>{lo.tests.join(', ')}</strong> — <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{lo.doctor} · {lo.date}</span></div>
                    <span className={`status-badge ${lo.status === 'completed' ? 'success' : lo.status === 'sample-collected' ? 'warning' : 'info'}`}>{lo.status}</span>
                  </div>
                </div>
              )) : <p style={{ color: 'var(--color-text-tertiary)', fontSize: '13px' }}>No lab orders on record</p>}
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => showToast('PDF report downloaded')}><Download size={16} /> Download PDF</button>
              <button className="btn btn-secondary" onClick={() => showToast('FHIR export generated')}><Share2 size={16} /> FHIR export</button>
              <button className="btn btn-ghost" onClick={() => setShowPatientRecord(false)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
