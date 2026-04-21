import React, { useState, useEffect, useRef } from 'react';
import { Plus, Search, Clock, ChevronRight, CheckCircle, SkipForward, RefreshCw, User, AlertTriangle, Printer, FileText, Camera, Zap } from 'lucide-react';
import { PATIENTS, DOCTORS, PRESCRIPTIONS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const DRUG_INTERACTIONS = [
  { a: 'Warfarin', b: 'Aspirin', level: 'major', note: 'Increased bleeding risk' },
  { a: 'Metformin', b: 'Alcohol', level: 'moderate', note: 'Lactic acidosis risk' },
];

const ROLE_TABS: Record<string, string[]> = {
  admin:        ['queue', 'consultation', 'patients', 'prescriptions'],
  doctor:       ['queue', 'consultation', 'patients', 'prescriptions'],
  'front-desk': ['queue', 'patients'],
  nurse:        ['queue'],
  pharmacist:   ['prescriptions'],
};

export default function OPD() {
  const { opdQueue, setOpdQueue, showToast, currentRole } = useApp();
  const allowedTabs = ROLE_TABS[currentRole] ?? ['queue', 'consultation', 'patients', 'prescriptions'];
  const initTab = currentRole === 'doctor' ? 'consultation' : currentRole === 'pharmacist' ? 'prescriptions' : 'queue';
  const [activeTab, setActiveTab] = useState(initTab);
  const [showRegModal, setShowRegModal] = useState(false);
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [showQueueDisplay, setShowQueueDisplay] = useState(false);
  const [showReferModal, setShowReferModal] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [patientSearch, setPatientSearch] = useState('');
  const [isNewPatient, setIsNewPatient] = useState(true);
  const [newPatient, setNewPatient] = useState({ name: '', phone: '', dob: '', gender: 'Male', address: '', doctor: '', hasInsurance: false, insurer: '' });
  const [ocrPhase, setOcrPhase] = useState<'idle' | 'scanning' | 'done'>('idle');
  const ocrTimers = useRef<NodeJS.Timeout[]>([]);
  const [drugInventory, setDrugInventory] = useState<Record<string, { stock: number; status: string }>>({
    paracetamol: { stock: 2840, status: 'in-stock' },
    amoxicillin: { stock: 120, status: 'low' },
    metformin: { stock: 0, status: 'out-of-stock' },
    cetirizine: { stock: 654, status: 'in-stock' },
    losartan: { stock: 88, status: 'low' },
  });

  const runOCR = () => {
    setOcrPhase('scanning');
    const push = (fn: () => void, ms: number) => { ocrTimers.current.push(setTimeout(fn, ms)); };
    push(() => setNewPatient(p => ({ ...p, name: 'Priya Mehta' })), 1400);
    push(() => setNewPatient(p => ({ ...p, dob: '1997-06-18' })), 1900);
    push(() => setNewPatient(p => ({ ...p, gender: 'Female' })), 2300);
    push(() => setNewPatient(p => ({ ...p, phone: '9765432109' })), 2700);
    push(() => setNewPatient(p => ({ ...p, address: '14B Lotus Society, Andheri West, Mumbai' })), 3100);
    push(() => setOcrPhase('done'), 3600);
  };

  const getDrugStockInfo = (drugName: string) => {
    const key = drugName.toLowerCase().split(' ')[0];
    return drugInventory[key] || null;
  };

  const [rx, setRx] = useState({ diagnosis: '', chiefComplaint: '', notes: '', drugs: [{ name: '', dose: '', freq: '', days: '7', notes: '' }], labTests: [] as string[], referTo: '' });
  const [drugWarning, setDrugWarning] = useState('');
  const [paymentMode, setPaymentMode] = useState('UPI');

  const filteredPatients = PATIENTS.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.phone.includes(searchTerm) || p.id.includes(searchTerm)
  );

  const checkDrugInteraction = (drugs: any[]) => {
    const names = drugs.map(d => d.name.toLowerCase());
    for (const inter of DRUG_INTERACTIONS) {
      if (names.some(n => n.includes(inter.a.toLowerCase())) && names.some(n => n.includes(inter.b.toLowerCase()))) {
        setDrugWarning(`⚠ Drug interaction: ${inter.a} + ${inter.b} — ${inter.note} (${inter.level})`);
        return;
      }
    }
    setDrugWarning('');
  };

  const handleMarkComplete = (token: string) => {
    setOpdQueue(q => q.map(t => t.token === token ? { ...t, status: 'complete' } : t));
    const waiting = opdQueue.filter(t => t.status === 'waiting');
    if (waiting.length > 0) {
      setOpdQueue(q => q.map(t => t.token === waiting[0].token ? { ...t, status: 'current', waitTime: 0 } : t));
    }
    showToast('Consultation complete. Next patient called. Prescription auto-sent to pharmacy.');
  };

  const handleSkipToken = (token: string) => {
    setOpdQueue(q => q.map(t => t.token === token ? { ...t, status: 'skipped' } : t));
    showToast(`Token ${token} skipped. Can be re-activated by front desk.`);
  };

  const handleReactivate = (token: string) => {
    setOpdQueue(q => q.map(t => t.token === token ? { ...t, status: 'waiting' } : t));
    showToast(`Token ${token} re-activated.`);
  };

  const handleIssueToken = () => {
    if (!newPatient.name || !newPatient.phone || !newPatient.doctor) {
      showToast('Please fill name, phone, and doctor fields'); return;
    }
    const doctor = DOCTORS.find(d => d.id === newPatient.doctor);
    const prefix = newPatient.doctor.slice(-1).toUpperCase();
    const doctorQueue = opdQueue.filter(t => t.doctor === doctor?.name);
    const tokenNum = `${prefix}${String(doctorQueue.length + 1).padStart(3, '0')}`;
    const fee = doctor?.fee || 500;
    setOpdQueue(q => [...q, {
      token: tokenNum, patient: newPatient.name, status: 'waiting',
      doctor: doctor?.name || '', waitTime: doctorQueue.length * (doctor?.avgTime || 12)
    }]);
    setShowRegModal(false);
    showToast(`Token ${tokenNum} issued. Fee ₹${fee} collected via ${paymentMode}. Receipt sent to patient.`);
    setNewPatient({ name: '', phone: '', dob: '', gender: 'Male', address: '', doctor: '', hasInsurance: false, insurer: '' });
  };

  const handleSavePrescription = () => {
    if (!rx.diagnosis) { showToast('Please enter a diagnosis'); return; }
    if (drugWarning) { showToast('Drug interaction warning must be acknowledged before saving'); return; }
    showToast('Prescription saved. Pharmacy order auto-created. Digital copy sent to patient. Medical record updated.');
    setShowConsultModal(false);
    setRx({ diagnosis: '', chiefComplaint: '', notes: '', drugs: [{ name: '', dose: '', freq: '', days: '7', notes: '' }], labTests: [], referTo: '' });
  };

  // Doctor sees only their own queue; all other roles see the full queue
  const MY_DOCTOR_NAME = 'Dr. Meera Iyer'; // logged-in doctor from CREDENTIALS
  const visibleDoctors = currentRole === 'doctor'
    ? DOCTORS.filter(d => d.name === MY_DOCTOR_NAME)
    : DOCTORS;

  const doctorsWithQueue = visibleDoctors.map(d => ({
    ...d,
    queueItems: opdQueue.filter(t => t.doctor === d.name),
    current: opdQueue.find(t => t.doctor === d.name && t.status === 'current'),
    waitingCount: opdQueue.filter(t => t.doctor === d.name && t.status === 'waiting').length,
  }));

  // Doctor's patients: only patients in their own queue
  const visiblePatients = currentRole === 'doctor'
    ? filteredPatients.filter(p => opdQueue.some(t => t.patient === p.name && t.doctor === MY_DOCTOR_NAME))
    : filteredPatients;

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">OPD — Outpatient department</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {currentRole === 'doctor' ? 'My consultation queue and patient management'
              : currentRole === 'front-desk' ? 'Queue management and patient registration'
              : currentRole === 'nurse' ? 'OPD queue — view only'
              : 'Token queue, consultations, prescriptions, and lab orders'}
          </p>
        </div>
        <div className="flex gap-sm">
          {(currentRole === 'admin' || currentRole === 'front-desk') && (
            <button className="btn btn-secondary" onClick={() => setShowQueueDisplay(true)}>Queue display</button>
          )}
          {(currentRole === 'admin' || currentRole === 'front-desk' || currentRole === 'doctor') && (
            <button className="btn btn-primary" onClick={() => setShowRegModal(true)}><Plus size={16} /> Register patient</button>
          )}
        </div>
      </div>

      {/* Live stats bar */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
        {[
          { label: 'In consultation', value: opdQueue.filter(t => t.status === 'current').length, color: 'info' },
          { label: 'Waiting', value: opdQueue.filter(t => t.status === 'waiting').length, color: 'warning' },
          { label: 'Completed today', value: opdQueue.filter(t => t.status === 'complete').length, color: 'success' },
          { label: 'Skipped', value: opdQueue.filter(t => t.status === 'skipped').length, color: 'neutral' },
        ].map((s, i) => (
          <div key={i} style={{ background: `var(--status-${s.color}-bg)`, color: `var(--status-${s.color}-text)`, padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: 500 }}>
            {s.label}: <strong>{s.value}</strong>
          </div>
        ))}
      </div>

      {currentRole === 'nurse' && (
        <div className="info-strip" style={{ marginBottom: '16px' }}>
          Nurse view — queue is read-only. Contact front desk to update token status.
        </div>
      )}
      <div className="tabs">
        {allowedTabs.map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'queue' && opdQueue.filter(x => x.status === 'waiting').length > 0 &&
              <span style={{ marginLeft: '6px', background: 'var(--color-primary)', color: 'white', borderRadius: '10px', padding: '1px 7px', fontSize: '11px' }}>{opdQueue.filter(x => x.status === 'waiting').length}</span>}
          </button>
        ))}
      </div>

      {activeTab === 'queue' && (
        <div className="grid grid-2">
          {doctorsWithQueue.map(doc => (
            <div key={doc.id} className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600, fontSize: '15px' }}>{doc.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{doc.specialty} · Fee ₹{doc.fee}</div>
                </div>
                <div className="flex gap-sm items-center">
                  <span className={`status-badge ${doc.status === 'available' ? 'success' : doc.status === 'busy' ? 'warning' : 'neutral'}`}>{doc.status}</span>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{doc.waitingCount} waiting</span>
                </div>
              </div>

              {doc.current && (
                <div style={{ background: 'var(--color-primary)', color: 'white', padding: '10px 14px', borderRadius: '8px', marginBottom: '12px' }}>
                  <div style={{ fontSize: '11px', opacity: 0.8, marginBottom: '2px' }}>Now in consultation</div>
                  <div className="flex items-center justify-between">
                    <div style={{ fontWeight: 700, fontSize: '15px' }}>{doc.current.token} — {doc.current.patient}</div>
                    <div className="flex gap-sm">
                      <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => { setSelectedPatient(PATIENTS[0]); setSelectedDoctor(doc); setShowConsultModal(true); }}>
                        <FileText size={12} /> Open
                      </button>
                      <button style={{ background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '4px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}
                        onClick={() => handleMarkComplete(doc.current!.token)}>
                        <CheckCircle size={12} /> Done
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {!doc.current && doc.waitingCount === 0 && (
                <div style={{ padding: '16px 0', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '13px' }}>
                  No patients in queue
                </div>
              )}

              {opdQueue.filter(t => t.doctor === doc.name && t.status === 'waiting').map((t, i) => (
                <div key={t.token} className="flex items-center justify-between" style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)' }}>
                  <div className="flex items-center gap-sm">
                    <div className="queue-token" style={{ width: '38px', height: '38px', fontSize: '13px' }}>{t.token}</div>
                    <div>
                      <div style={{ fontSize: '13px', fontWeight: 500 }}>{t.patient}</div>
                      <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}><Clock size={10} style={{ display: 'inline' }} /> ~{t.waitTime} min · #{i + 1} in line</div>
                    </div>
                  </div>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleSkipToken(t.token)} title="Skip token">
                    <SkipForward size={13} />
                  </button>
                </div>
              ))}

              {opdQueue.filter(t => t.doctor === doc.name && t.status === 'skipped').map(t => (
                <div key={t.token} className="flex items-center justify-between" style={{ padding: '6px 0', opacity: 0.5 }}>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{t.token} — {t.patient} (skipped)</div>
                  <button className="btn btn-ghost btn-sm" onClick={() => handleReactivate(t.token)}><RefreshCw size={12} /> Re-activate</button>
                </div>
              ))}

              {doc.status === 'break' && (
                <div className="alert alert-warning" style={{ marginTop: '8px', marginBottom: 0, padding: '8px 12px' }}>
                  <AlertTriangle size={13} /> Doctor on break. Queue paused. Patients notified.
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'consultation' && (
        <div>
          <div className="info-strip">Active consultation rooms — click "Open consultation" to record diagnosis, prescription, and orders.</div>
          {(() => {
            const consultQueue = currentRole === 'doctor'
              ? opdQueue.filter(t => t.status === 'current' && t.doctor === MY_DOCTOR_NAME)
              : opdQueue.filter(t => t.status === 'current');
            return consultQueue.length === 0
              ? <div className="card"><div className="empty-state"><User size={40} /><p>No active consultations right now</p></div></div>
              : null;
          })()}
          {(currentRole === 'doctor'
            ? opdQueue.filter(t => t.status === 'current' && t.doctor === MY_DOCTOR_NAME)
            : opdQueue.filter(t => t.status === 'current')
          ).map(t => {
            const patient = PATIENTS.find(p => p.name === t.patient) || PATIENTS[0];
            return (
              <div key={t.token} className="card" style={{ marginBottom: '12px', borderLeft: '3px solid var(--color-primary)' }}>
                <div className="flex items-center justify-between">
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '15px' }}>{t.patient} <span style={{ color: 'var(--color-text-secondary)', fontWeight: 400, fontSize: '13px' }}>— Token {t.token}</span></div>
                    <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)' }}>Consulting with {t.doctor}</div>
                    <div className="patient-meta" style={{ marginTop: '6px' }}>
                      <div className="patient-meta-item"><span className="label">Age/Gender</span><span className="value">{patient.age}y / {patient.gender}</span></div>
                      <div className="patient-meta-item"><span className="label">Blood group</span><span className="value">{patient.blood}</span></div>
                      <div className="patient-meta-item"><span className="label">Insurance</span><span className="value">{patient.insurance ? patient.insurer : 'Self-pay'}</span></div>
                    </div>
                  </div>
                  <button className="btn btn-primary" onClick={() => { setSelectedPatient(patient); setShowConsultModal(true); }}>Open consultation</button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {activeTab === 'patients' && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <div className="search-bar">
              <Search size={16} />
              <input placeholder="Search by name, phone, ID..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
            </div>
          </div>
          {currentRole === 'doctor' && (
            <div className="info-strip" style={{ marginBottom: '12px' }}>Showing your patients only — {visiblePatients.length} patient{visiblePatients.length !== 1 ? 's' : ''} in your queue today.</div>
          )}
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Patient ID</th><th>Name</th><th>Age/Gender</th><th>Phone</th><th>Blood</th><th>Insurance</th><th>Last visit</th><th>Action</th></tr></thead>
                <tbody>
                  {visiblePatients.map(p => (
                    <tr key={p.id}>
                      <td style={{ color: 'var(--color-text-secondary)', fontFamily: 'monospace', fontSize: '12px' }}>{p.id}</td>
                      <td style={{ fontWeight: 500 }}>{p.name}</td>
                      <td>{p.age}y / {p.gender}</td>
                      <td>{p.phone}</td>
                      <td><span style={{ background: 'var(--status-danger-bg)', color: 'var(--status-danger-text)', padding: '2px 8px', borderRadius: '10px', fontSize: '12px', fontWeight: 500 }}>{p.blood}</span></td>
                      <td>{p.insurance ? <span className="status-badge success">{p.insurer}</span> : <span className="status-badge neutral">Self-pay</span>}</td>
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>2026-04-14</td>
                      <td>
                        <div className="flex gap-sm">
                          <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedPatient(p); setShowConsultModal(true); }}>Consult</button>
                          <button className="btn btn-ghost btn-sm" onClick={() => showToast('Patient profile opened in records')}>Profile <ChevronRight size={12} /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Today's prescriptions</span>
            <button className="btn btn-ghost btn-sm" onClick={() => showToast('Prescription report downloaded')}><Printer size={14} /> Print all</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Rx ID</th><th>Patient</th><th>Doctor</th><th>Date</th><th>Diagnosis</th><th>Drugs</th><th>Lab orders</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {PRESCRIPTIONS.map(rx => (
                  <tr key={rx.id}>
                    <td style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)', fontSize: '12px' }}>{rx.id}</td>
                    <td style={{ fontWeight: 500 }}>{PATIENTS.find(p => p.id === rx.patientId)?.name}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{rx.doctor}</td>
                    <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{rx.date}</td>
                    <td>{rx.diagnosis}</td>
                    <td>{rx.drugs.length} drug{rx.drugs.length > 1 ? 's' : ''}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>—</td>
                    <td><span className={`status-badge ${rx.status === 'dispensed' ? 'success' : 'warning'}`}>{rx.status}</span></td>
                    <td><button className="btn btn-ghost btn-sm" onClick={() => showToast('Prescription opened')}>View</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* ── REGISTRATION MODAL ── */}
      {showRegModal && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowRegModal(false)}>
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Register patient & issue token</span>
              <button className="modal-close" onClick={() => setShowRegModal(false)}>✕</button>
            </div>

            <div className="pill-tabs">
              <button className={`pill-tab ${isNewPatient ? 'active' : ''}`} onClick={() => setIsNewPatient(true)}>New patient</button>
              <button className={`pill-tab ${!isNewPatient ? 'active' : ''}`} onClick={() => setIsNewPatient(false)}>Existing patient</button>
            </div>

            {/* OCR scan banner */}
            {isNewPatient && (
              <div style={{ background: '#0D1117', borderRadius: '10px', padding: '12px 14px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                {ocrPhase === 'idle' && (
                  <>
                    <div style={{ width: '44px', height: '32px', background: '#1A202C', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <Camera size={18} color="rgba(255,255,255,0.4)" />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: 'rgba(255,255,255,0.85)' }}>OCR ID Scan — Zero manual typing</div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Scan Aadhaar / PAN / Passport · Auto-fills all fields</div>
                    </div>
                    <button onClick={runOCR} style={{ background: 'var(--color-primary)', border: 'none', color: 'white', padding: '7px 14px', borderRadius: '7px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px', fontFamily: 'inherit', flexShrink: 0 }}>
                      <Camera size={13} /> Scan ID
                    </button>
                  </>
                )}
                {ocrPhase === 'scanning' && (
                  <>
                    <div style={{ width: '44px', height: '32px', background: '#1A202C', borderRadius: '6px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, position: 'relative', overflow: 'hidden' }}>
                      <Camera size={18} color="#48BB78" />
                      <div style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'rgba(72,187,120,0.7)', animation: 'scanLine 0.8s linear infinite', top: 0 }} />
                      <style>{`@keyframes scanLine{0%{top:0}100%{top:100%}}`}</style>
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#48BB78' }}>Scanning ID card...</div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>OCR engine processing · Please hold card steady</div>
                    </div>
                    <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid #48BB78', borderTopColor: 'transparent', animation: 'spin 0.7s linear infinite', flexShrink: 0 }} />
                    <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                  </>
                )}
                {ocrPhase === 'done' && (
                  <>
                    <CheckCircle size={20} color="#48BB78" style={{ flexShrink: 0 }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: '12px', fontWeight: 700, color: '#48BB78' }}>ID detected & verified via Aadhaar API</div>
                      <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>All fields auto-filled · Zero manual entry required</div>
                    </div>
                    <span style={{ background: '#48BB7820', border: '1px solid #48BB7840', borderRadius: '6px', padding: '3px 9px', fontSize: '11px', color: '#48BB78', fontWeight: 600, flexShrink: 0 }}>Aadhaar ✓</span>
                  </>
                )}
              </div>
            )}

            {!isNewPatient ? (
              <div className="form-group">
                <label className="form-label">Search existing patient</label>
                <div className="search-bar" style={{ width: '100%' }}>
                  <Search size={16} />
                  <input placeholder="Name, phone, or patient ID..." value={patientSearch} onChange={e => setPatientSearch(e.target.value)} />
                </div>
                {patientSearch && (
                  <div style={{ border: '1px solid var(--color-border)', borderRadius: '8px', marginTop: '4px', overflow: 'hidden' }}>
                    {PATIENTS.filter(p => p.name.toLowerCase().includes(patientSearch.toLowerCase()) || p.phone.includes(patientSearch)).map(p => (
                      <div key={p.id} onClick={() => { setNewPatient({ ...newPatient, name: p.name, phone: p.phone }); setPatientSearch(''); }}
                        style={{ padding: '10px 14px', cursor: 'pointer', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between' }}>
                        <div><div style={{ fontWeight: 500 }}>{p.name}</div><div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{p.id} · {p.phone}</div></div>
                        <span className={`status-badge ${p.insurance ? 'success' : 'neutral'}`}>{p.insurance ? p.insurer : 'Self-pay'}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div className="two-col">
                <div className="form-group"><label className="form-label">Full name *</label><input className="form-input" placeholder="Patient's full name" value={newPatient.name} onChange={e => setNewPatient({ ...newPatient, name: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Phone number *</label><input className="form-input" placeholder="10-digit mobile" value={newPatient.phone} onChange={e => setNewPatient({ ...newPatient, phone: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Date of birth</label><input type="date" className="form-input" value={newPatient.dob} onChange={e => setNewPatient({ ...newPatient, dob: e.target.value })} /></div>
                <div className="form-group"><label className="form-label">Gender</label><select className="form-select" value={newPatient.gender} onChange={e => setNewPatient({ ...newPatient, gender: e.target.value })}><option>Male</option><option>Female</option><option>Other</option></select></div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}><label className="form-label">Address</label><input className="form-input" placeholder="Street, city" value={newPatient.address} onChange={e => setNewPatient({ ...newPatient, address: e.target.value })} /></div>
                <div className="form-group">
                  <label className="form-label">Insurance?</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', height: '38px', cursor: 'pointer' }}>
                    <input type="checkbox" checked={newPatient.hasInsurance} onChange={e => setNewPatient({ ...newPatient, hasInsurance: e.target.checked })} />
                    Patient has insurance coverage
                  </label>
                </div>
                {newPatient.hasInsurance && <div className="form-group"><label className="form-label">Insurer name</label><input className="form-input" placeholder="e.g. Star Health" value={newPatient.insurer} onChange={e => setNewPatient({ ...newPatient, insurer: e.target.value })} /></div>}
              </div>
            )}

            <div className="divider" />

            <div className="form-group">
              <label className="form-label">Select doctor *</label>
              <select className="form-select" value={newPatient.doctor} onChange={e => setNewPatient({ ...newPatient, doctor: e.target.value })}>
                <option value="">Choose doctor / specialty</option>
                {DOCTORS.map(d => (
                  <option key={d.id} value={d.id} disabled={d.status === 'break'}>
                    {d.name} ({d.specialty}) — ₹{d.fee} · {d.queue} waiting · ~{d.queue * d.avgTime}min{d.status === 'break' ? ' [ON BREAK]' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Payment mode</label>
              <div className="flex gap-sm">
                {['Cash', 'Card', 'UPI'].map(m => (
                  <button key={m} onClick={() => setPaymentMode(m)} className="btn btn-sm" style={{ background: paymentMode === m ? 'var(--color-primary)' : 'white', color: paymentMode === m ? 'white' : 'var(--color-primary)', border: `1px solid ${paymentMode === m ? 'var(--color-primary)' : 'var(--color-border)'}` }}>{m}</button>
                ))}
              </div>
            </div>

            {newPatient.doctor && (
              <div className="info-strip">
                Consultation fee: <strong>₹{DOCTORS.find(d => d.id === newPatient.doctor)?.fee}</strong> — to be collected via {paymentMode}.
                {newPatient.hasInsurance && ' OPD generally not cashless — patient pays and claims separately.'}
              </div>
            )}

            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowRegModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleIssueToken}>Collect fee & issue token</button>
            </div>
          </div>
        </div>
      )}

      {/* ── CONSULTATION MODAL ── */}
      {showConsultModal && selectedPatient && (
        <div className="modal-overlay" onClick={e => e.target === e.currentTarget && setShowConsultModal(false)}>
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Consultation — {selectedPatient.name}</span>
              <button className="modal-close" onClick={() => setShowConsultModal(false)}>✕</button>
            </div>

            {/* Patient banner */}
            <div style={{ background: 'var(--color-bg-page)', borderRadius: '8px', padding: '12px 16px', marginBottom: '16px', display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
              {[{ l: 'Patient ID', v: selectedPatient.id }, { l: 'Age/Gender', v: `${selectedPatient.age}y / ${selectedPatient.gender}` }, { l: 'Blood group', v: selectedPatient.blood }, { l: 'Phone', v: selectedPatient.phone }, { l: 'Insurance', v: selectedPatient.insurance ? selectedPatient.insurer : 'Self-pay' }].map((m, i) => (
                <div key={i} className="patient-meta-item"><span className="label">{m.l}</span><span className="value">{m.v}</span></div>
              ))}
            </div>

            {/* Past visits quick view */}
            {PRESCRIPTIONS.filter(p => p.patientId === selectedPatient.id).length > 0 && (
              <div style={{ marginBottom: '16px' }}>
                <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: '6px' }}>PREVIOUS VISITS</div>
                {PRESCRIPTIONS.filter(p => p.patientId === selectedPatient.id).slice(0, 2).map(prev => (
                  <div key={prev.id} style={{ fontSize: '12px', padding: '6px 10px', background: 'var(--color-bg-page)', borderRadius: '6px', marginBottom: '4px', color: 'var(--color-text-secondary)' }}>
                    {prev.date} · <strong>{prev.diagnosis}</strong> · {prev.drugs.map(d => d.name).join(', ')}
                  </div>
                ))}
              </div>
            )}

            <div className="divider" />

            <div className="two-col">
              <div className="form-group">
                <label className="form-label">Chief complaint</label>
                <input className="form-input" placeholder="Patient's main complaint..." value={rx.chiefComplaint} onChange={e => setRx({ ...rx, chiefComplaint: e.target.value })} />
              </div>
              <div className="form-group">
                <label className="form-label">Diagnosis *</label>
                <input className="form-input" placeholder="Primary diagnosis / ICD code" value={rx.diagnosis} onChange={e => setRx({ ...rx, diagnosis: e.target.value })} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Clinical notes</label>
              <textarea className="form-textarea" rows={2} placeholder="Examination findings, history, clinical notes..." value={rx.notes} onChange={e => setRx({ ...rx, notes: e.target.value })} />
            </div>

            {/* Prescription builder */}
            <div style={{ marginBottom: '16px' }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <label className="form-label" style={{ margin: 0, fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '14px' }}>Prescription</label>
                <button className="btn btn-ghost btn-sm" onClick={() => { const d = [...rx.drugs, { name: '', dose: '', freq: '', days: '7', notes: '' }]; setRx({ ...rx, drugs: d }); }}>+ Add drug</button>
              </div>

              {rx.drugs.map((drug, i) => {
                const stockInfo = drug.name.length > 2 ? getDrugStockInfo(drug.name) : null;
                return (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 2fr 1fr auto', gap: '8px', marginBottom: '8px', alignItems: 'end' }}>
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <label className="form-label" style={{ fontSize: '11px' }}>Drug name</label>
                      {stockInfo && (
                        <span style={{ fontSize: '10px', fontWeight: 600, padding: '1px 7px', borderRadius: '8px', background: stockInfo.status === 'in-stock' ? 'var(--status-success-bg)' : stockInfo.status === 'low' ? 'var(--status-warning-bg)' : 'var(--status-danger-bg)', color: stockInfo.status === 'in-stock' ? 'var(--status-success-text)' : stockInfo.status === 'low' ? 'var(--status-warning-text)' : 'var(--status-danger-text)', display: 'flex', alignItems: 'center', gap: '3px' }}>
                          <Zap size={9} /> {stockInfo.status === 'in-stock' ? `Stock: ${stockInfo.stock}` : stockInfo.status === 'low' ? `Low: ${stockInfo.stock}` : 'Out of stock'}
                        </span>
                      )}
                    </div>
                    <input className="form-input" placeholder="Generic name" value={drug.name}
                      onChange={e => { const d = [...rx.drugs]; d[i].name = e.target.value; setRx({ ...rx, drugs: d }); checkDrugInteraction(d); }} />
                  </div>
                  <div><label className="form-label" style={{ fontSize: '11px' }}>Dose</label>
                    <input className="form-input" placeholder="500mg" value={drug.dose} onChange={e => { const d = [...rx.drugs]; d[i].dose = e.target.value; setRx({ ...rx, drugs: d }); }} />
                  </div>
                  <div><label className="form-label" style={{ fontSize: '11px' }}>Frequency</label>
                    <select className="form-select" value={drug.freq} onChange={e => { const d = [...rx.drugs]; d[i].freq = e.target.value; setRx({ ...rx, drugs: d }); }}>
                      <option value="">Select...</option>
                      {['Once daily', 'Twice daily', 'Thrice daily', 'Four times daily', 'Once at night', 'SOS', 'Before meals', 'After meals'].map(f => <option key={f}>{f}</option>)}
                    </select>
                  </div>
                  <div><label className="form-label" style={{ fontSize: '11px' }}>Days</label>
                    <input className="form-input" placeholder="7" value={drug.days} onChange={e => { const d = [...rx.drugs]; d[i].days = e.target.value; setRx({ ...rx, drugs: d }); }} />
                  </div>
                  <button className="btn btn-danger btn-sm" style={{ height: '38px', marginTop: '18px' }} onClick={() => { const d = rx.drugs.filter((_, j) => j !== i); setRx({ ...rx, drugs: d }); }}>✕</button>
                </div>
                );
              })}

              {drugWarning && (
                <div className="alert alert-warning">
                  <AlertTriangle size={14} />
                  <div>
                    <div>{drugWarning}</div>
                    <button className="btn btn-ghost btn-sm" style={{ marginTop: '4px', color: 'var(--status-warning-text)' }} onClick={() => setDrugWarning('')}>Acknowledge & proceed</button>
                  </div>
                </div>
              )}
            </div>

            {/* Lab orders */}
            <div style={{ marginBottom: '16px' }}>
              <label className="form-label" style={{ fontWeight: 600, color: 'var(--color-text-primary)', fontSize: '14px' }}>Lab investigations (optional)</label>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '6px' }}>
                {['CBC', 'Blood Sugar Fasting', 'Lipid Profile', 'LFT', 'KFT', 'Urine Routine', 'X-Ray Chest', 'ECG', 'HbA1c', 'Thyroid Profile'].map(test => (
                  <label key={test} style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer', fontSize: '13px', background: rx.labTests.includes(test) ? 'var(--color-primary-light)' : 'var(--color-bg-page)', padding: '4px 10px', borderRadius: '6px', border: `1px solid ${rx.labTests.includes(test) ? 'var(--color-primary)' : 'var(--color-border)'}`, color: rx.labTests.includes(test) ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>
                    <input type="checkbox" checked={rx.labTests.includes(test)} onChange={e => setRx({ ...rx, labTests: e.target.checked ? [...rx.labTests, test] : rx.labTests.filter(t => t !== test) })} style={{ display: 'none' }} />
                    {test}
                  </label>
                ))}
              </div>
              {rx.labTests.length > 0 && <div style={{ marginTop: '6px', fontSize: '12px', color: 'var(--color-text-secondary)' }}>Lab order will be auto-created for: {rx.labTests.join(', ')}</div>}
            </div>

            <div className="modal-footer">
              <button className="btn btn-ghost btn-sm" onClick={() => { showToast('Patient referred to specialist. New token issued for referred doctor.'); setShowReferModal(true); setShowConsultModal(false); }}>Refer to specialist</button>
              <button className="btn btn-secondary btn-sm" onClick={() => { showToast('IPD admission triggered. Front desk notified to prepare admission.'); setShowConsultModal(false); }}>Admit to IPD</button>
              <button className="btn btn-secondary" onClick={() => setShowConsultModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSavePrescription}>Save & send to pharmacy</button>
            </div>
          </div>
        </div>
      )}

      {/* ── QUEUE DISPLAY MODAL (Big screen view) ── */}
      {showQueueDisplay && (
        <div className="modal-overlay" onClick={() => setShowQueueDisplay(false)}>
          <div className="modal modal-wide" style={{ maxWidth: '900px', background: '#1B1C1B', color: 'white' }}>
            <div style={{ padding: '20px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 700 }}>OPD Queue Display</div>
                <div style={{ fontSize: '14px', opacity: 0.6 }}>MedNavHeal City Hospital · {new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
              <button style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer', fontSize: '13px' }} onClick={() => setShowQueueDisplay(false)}>Close</button>
            </div>
            <div style={{ padding: '24px', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px' }}>
              {DOCTORS.map(doc => {
                const current = opdQueue.find(t => t.doctor === doc.name && t.status === 'current');
                const waiting = opdQueue.filter(t => t.doctor === doc.name && t.status === 'waiting');
                return (
                  <div key={doc.id} style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '12px', padding: '16px' }}>
                    <div style={{ fontSize: '13px', opacity: 0.7, marginBottom: '4px' }}>{doc.specialty}</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '12px' }}>{doc.name}</div>
                    {current ? (
                      <div style={{ background: 'var(--color-primary)', borderRadius: '8px', padding: '10px 14px', marginBottom: '10px' }}>
                        <div style={{ fontSize: '11px', opacity: 0.8 }}>Now serving</div>
                        <div style={{ fontSize: '28px', fontWeight: 700 }}>{current.token}</div>
                        <div style={{ fontSize: '13px', opacity: 0.9 }}>{current.patient}</div>
                      </div>
                    ) : (
                      <div style={{ background: 'rgba(255,255,255,0.05)', borderRadius: '8px', padding: '10px 14px', marginBottom: '10px', textAlign: 'center', opacity: 0.5 }}>No patient</div>
                    )}
                    {waiting.slice(0, 3).map((t, i) => (
                      <div key={t.token} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', fontSize: '13px', opacity: 0.7 }}>
                        <span>#{i + 1} — {t.token}</span><span>{t.patient}</span>
                      </div>
                    ))}
                    {waiting.length > 3 && <div style={{ fontSize: '12px', opacity: 0.5, marginTop: '4px' }}>+{waiting.length - 3} more</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* ── REFER MODAL ── */}
      {showReferModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Refer to specialist</span>
              <button className="modal-close" onClick={() => setShowReferModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Refer to doctor</label>
              <select className="form-select">{DOCTORS.map(d => <option key={d.id}>{d.name} ({d.specialty})</option>)}</select>
            </div>
            <div className="form-group">
              <label className="form-label">Referral reason</label>
              <textarea className="form-textarea" rows={3} placeholder="Clinical reason for referral..." />
            </div>
            <div className="info-strip">A new token will be issued for the referred doctor. Patient will be notified with the token number and estimated wait time.</div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowReferModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Referral created. Patient notified with new token.'); setShowReferModal(false); }}>Create referral</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
