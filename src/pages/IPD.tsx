import React, { useState, useEffect } from 'react';
import { Plus, BedDouble, Activity, AlertTriangle, CheckCircle, User, Zap, Bell } from 'lucide-react';
import { BEDS, PATIENTS, DOCTORS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const IPD_PATIENTS = [
  { id: 'IP001', patientId: 'P001', patient: 'Rahul Sharma', doctor: 'Dr. Anil Kapoor', ward: 'Semi-Private C', room: '402', bed: 'B402', admitted: '2026-04-09', diagnosis: 'Acute MI', status: 'stable', insurance: true, insurer: 'Star Health', advance: 15000, runningBill: 42800, wristband: 'WB001', dietPlan: 'Cardiac diet — low sodium' },
  { id: 'IP002', patientId: 'P003', patient: 'Arjun Patel', doctor: 'Dr. Sanjeev Kumar', ward: 'General Ward A', room: '101', bed: 'B101', admitted: '2026-04-10', diagnosis: 'Knee arthroplasty', status: 'post-op', insurance: true, insurer: 'HDFC ERGO', advance: 20000, runningBill: 95200, wristband: 'WB002', dietPlan: 'Diabetic + Low sodium' },
  { id: 'IP003', patientId: 'P004', patient: 'Sunita Rao', doctor: 'Dr. Ravi Shankar', ward: 'ICU', room: '301', bed: 'B301', admitted: '2026-04-11', diagnosis: 'Acute stroke', status: 'critical', insurance: false, insurer: '', advance: 30000, runningBill: 78600, wristband: 'WB003', dietPlan: 'Liquid diet' },
  { id: 'IP004', patientId: 'P006', patient: 'Lakshmi Nair', doctor: 'Dr. Meera Iyer', ward: 'General Ward A', room: '103', bed: 'B103', admitted: '2026-04-12', diagnosis: 'COPD exacerbation', status: 'improving', insurance: true, insurer: 'LIC Health', advance: 10000, runningBill: 28400, wristband: 'WB004', dietPlan: 'Liquid diet' },
  { id: 'IP005', patientId: 'P005', patient: 'Mohammed Irfan', doctor: 'Dr. Pooja Singh', ward: 'Private Ward B', room: '201', bed: 'B201', admitted: '2026-04-13', diagnosis: 'Typhoid fever', status: 'stable', insurance: true, insurer: 'New India', advance: 8000, runningBill: 15600, wristband: 'WB005', dietPlan: 'High protein — Halal only' },
];

const SHIFT_PATIENTS = IPD_PATIENTS.map(p => ({
  ...p,
  lastVitals: { temp: (97 + Math.random() * 3).toFixed(1), bp: `${120 + Math.floor(Math.random() * 20)}/${75 + Math.floor(Math.random() * 15)}`, pulse: 70 + Math.floor(Math.random() * 20), spo2: 94 + Math.floor(Math.random() * 5) },
  medications: ['Current medications noted', 'Next dose scheduled'],
  pendingTasks: Math.floor(Math.random() * 3),
}));

const IPD_ROLE_TABS: Record<string, string[]> = {
  admin:        ['patients', 'bed-map', 'nursing', 'ward-rounds', 'billing-summary'],
  doctor:       ['patients', 'ward-rounds', 'billing-summary'],
  nurse:        ['nursing', 'patients', 'bed-map'],
  'front-desk': ['bed-map', 'patients', 'billing-summary'],
  insurance:    ['patients', 'billing-summary'],
};

export default function IPD() {
  const { showToast, currentRole } = useApp();
  const allowedTabs = IPD_ROLE_TABS[currentRole] ?? ['patients', 'bed-map', 'nursing', 'ward-rounds', 'billing-summary'];
  const initTab = currentRole === 'nurse' ? 'nursing' : currentRole === 'front-desk' ? 'bed-map' : 'patients';
  const [activeTab, setActiveTab] = useState(initTab);
  const [selectedPatient, setSelectedPatient] = useState<any>(null);
  const [showAdmitModal, setShowAdmitModal] = useState(false);
  const [showDischargeModal, setShowDischargeModal] = useState(false);
  const [showVitalsModal, setShowVitalsModal] = useState(false);
  const [showHandoverModal, setShowHandoverModal] = useState(false);
  const [showWardRoundModal, setShowWardRoundModal] = useState(false);
  const [vitals, setVitals] = useState({ temp: '', bp: '', pulse: '', spo2: '', weight: '', notes: '' });
  const [admit, setAdmit] = useState({ patient: '', doctor: '', bed: '', reason: '', advance: '', isEmergency: false });
  const [handoverConfirmed, setHandoverConfirmed] = useState<string[]>([]);
  const [dischargeChecklist, setDischargeChecklist] = useState<string[]>([]);

  useEffect(() => {
    // Simulate discharge pre-processing for Mohammed Irfan (target discharge in 2-3 days)
    const steps = ['Discharge summary drafted', 'Final bill compiled (₹15,600)', 'Home medications list prepared', 'Follow-up appointment booked (Apr 20)'];
    steps.forEach((step, i) => {
      setTimeout(() => setDischargeChecklist(c => [...c, step]), (i + 1) * 3000);
    });
  }, []);

  // Doctor sees only their own admitted patients
  const MY_DOCTOR_NAME = 'Dr. Meera Iyer';
  const visibleIPDPatients = currentRole === 'doctor'
    ? IPD_PATIENTS.filter(p => p.doctor === MY_DOCTOR_NAME)
    : IPD_PATIENTS;

  const occupied = BEDS.filter(b => b.status === 'occupied').length;
  const vacant = BEDS.filter(b => b.status === 'vacant').length;
  const criticalCount = IPD_PATIENTS.filter(p => p.status === 'critical').length;

  const isVitalAbnormal = (v: typeof vitals) => {
    const temp = parseFloat(v.temp);
    const spo2 = parseInt(v.spo2);
    const pulse = parseInt(v.pulse);
    return (temp > 100 || temp < 96) || spo2 < 94 || pulse > 110 || pulse < 50;
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">IPD — Inpatient department</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {currentRole === 'nurse' ? 'Nursing care — vitals, medications, and meal tracking'
              : currentRole === 'front-desk' ? 'Bed management and patient admissions'
              : currentRole === 'insurance' ? 'IPD admissions and billing — insurance view'
              : currentRole === 'doctor' ? 'My admitted patients and ward rounds'
              : 'Admissions, bed management, nursing care, ward rounds, and discharge'}
          </p>
        </div>
        <div className="flex gap-sm">
          {(currentRole === 'admin' || currentRole === 'nurse') && (
            <button className="btn btn-secondary" onClick={() => setShowHandoverModal(true)}>Shift handover</button>
          )}
          {(currentRole === 'admin' || currentRole === 'front-desk' || currentRole === 'doctor') && (
            <button className="btn btn-primary" onClick={() => setShowAdmitModal(true)}><Plus size={16} /> Admit patient</button>
          )}
        </div>
      </div>

      {/* Smart Discharge Pre-processing panel */}
      {dischargeChecklist.length > 0 && (
        <div style={{ background: '#0D1117', border: '1px solid rgba(72,187,120,0.3)', borderRadius: '12px', padding: '14px 16px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
            <Zap size={14} color="#48BB78" />
            <span style={{ fontSize: '12px', fontWeight: 700, color: '#48BB78', letterSpacing: '0.3px' }}>Smart Discharge Pre-processing — Mohammed Irfan (Rm 201)</span>
            <span style={{ marginLeft: 'auto', fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Target discharge in 2 days</span>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {['Discharge summary drafted', 'Final bill compiled (₹15,600)', 'Home medications list prepared', 'Follow-up appointment booked (Apr 20)'].map((step, i) => {
              const done = dischargeChecklist.includes(step);
              return (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', background: done ? 'rgba(72,187,120,0.12)' : 'rgba(255,255,255,0.04)', border: `1px solid ${done ? 'rgba(72,187,120,0.3)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '8px', padding: '5px 10px', fontSize: '12px', color: done ? '#48BB78' : 'rgba(255,255,255,0.3)', transition: 'all 0.4s', fontWeight: done ? 500 : 400 }}>
                  {done ? <CheckCircle size={11} /> : <div style={{ width: '11px', height: '11px', borderRadius: '50%', border: '1.5px solid rgba(255,255,255,0.15)' }} />}
                  {step}
                </div>
              );
            })}
          </div>
          {dischargeChecklist.length === 4 && (
            <div style={{ marginTop: '10px', display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(72,187,120,0.1)', borderRadius: '8px', padding: '8px 10px' }}>
              <Bell size={12} color="#48BB78" />
              <span style={{ fontSize: '11px', color: '#48BB78', fontWeight: 600 }}>Discharge documents ready — Patient & family will be notified when doctor approves.</span>
              <button onClick={() => showToast('Family notified: Gate pass ready for Mohammed Irfan, Rm 201')} style={{ marginLeft: 'auto', background: '#48BB7820', border: '1px solid #48BB7840', borderRadius: '6px', padding: '4px 10px', fontSize: '11px', color: '#48BB78', cursor: 'pointer', fontWeight: 600, fontFamily: 'inherit', flexShrink: 0 }}>Notify family</button>
            </div>
          )}
        </div>
      )}

      {criticalCount > 0 && (
        <div className="alert alert-danger">
          <AlertTriangle size={16} />
          <strong>{criticalCount} critical patient{criticalCount > 1 ? 's' : ''} in ICU</strong> — Sunita Rao (Rm 301) — continuous monitoring active. On-duty doctor notified.
        </div>
      )}

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Total beds', value: BEDS.length, sub: `${occupied} occupied · ${vacant} vacant`, icon: BedDouble },
          { label: 'Active IPD patients', value: IPD_PATIENTS.length, sub: `${criticalCount} critical`, icon: User },
          { label: 'Running bills total', value: `₹${(IPD_PATIENTS.reduce((s, p) => s + p.runningBill, 0) / 100000).toFixed(1)}L`, sub: 'Across all patients', icon: Activity },
          { label: 'Avg stay duration', value: '3.8 days', sub: 'Current admissions', icon: Activity },
        ].map((m, i) => (
          <div key={i} className="metric-card">
            <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
              <span className="metric-label">{m.label}</span>
              <m.icon size={16} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className="metric-value">{m.value}</div>
            <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{m.sub}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {allowedTabs.map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {/* PATIENTS TAB */}
      {activeTab === 'patients' && (
        <div className="card">
          {currentRole === 'doctor' && (
            <div className="info-strip" style={{ marginBottom: '12px' }}>Showing your admitted patients only ({visibleIPDPatients.length} patient{visibleIPDPatients.length !== 1 ? 's' : ''}).</div>
          )}
          <div className="table-wrap">
            <table>
              <thead><tr><th>Patient</th><th>Doctor</th><th>Ward / Room</th><th>Wristband</th><th>Admitted</th><th>Diagnosis</th><th>Running bill</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {visibleIPDPatients.map(p => (
                  <tr key={p.id} className={p.status === 'critical' ? 'selected' : ''}>
                    <td><div style={{ fontWeight: 500 }}>{p.patient}</div><div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{p.insurance ? p.insurer : 'Self-pay'}</div></td>
                    <td style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{p.doctor}</td>
                    <td>{p.ward}<div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Rm {p.room}</div></td>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-primary)' }}>{p.wristband}</td>
                    <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{p.admitted}</td>
                    <td>{p.diagnosis}</td>
                    <td><div style={{ fontWeight: 600 }}>₹{p.runningBill.toLocaleString()}</div><div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Adv: ₹{p.advance.toLocaleString()}</div></td>
                    <td><span className={`status-badge ${p.status === 'critical' ? 'danger' : p.status === 'stable' ? 'success' : p.status === 'improving' ? 'info' : 'warning'}`}>{p.status}</span></td>
                    <td>
                      <div className="flex gap-sm">
                        {(currentRole === 'admin' || currentRole === 'nurse') && (
                          <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedPatient(p); setShowVitalsModal(true); }}>Vitals</button>
                        )}
                        {(currentRole === 'admin' || currentRole === 'doctor') && (
                          <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedPatient(p); setShowWardRoundModal(true); }}>Round</button>
                        )}
                        {(currentRole === 'admin' || currentRole === 'doctor') && (
                          <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedPatient(p); setShowDischargeModal(true); }}>Discharge</button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* BED MAP TAB */}
      {activeTab === 'bed-map' && (
        <div>
          {['General Ward A', 'Private Ward B', 'Semi-Private C', 'ICU'].map(ward => {
            const wardBeds = BEDS.filter(b => b.ward === ward);
            const occ = wardBeds.filter(b => b.status === 'occupied').length;
            return (
              <div key={ward} className="card" style={{ marginBottom: '16px' }}>
                <div className="card-header">
                  <span className="card-title">{ward}</span>
                  <div className="flex gap-sm items-center">
                    <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{occ}/{wardBeds.length} occupied</span>
                    <div style={{ width: '80px', height: '6px', background: 'var(--color-bg-page)', borderRadius: '3px', overflow: 'hidden' }}>
                      <div style={{ height: '100%', width: `${Math.round(occ / wardBeds.length * 100)}%`, background: occ / wardBeds.length > 0.8 ? 'var(--status-danger-dot)' : 'var(--color-primary)', borderRadius: '3px' }} />
                    </div>
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                  {wardBeds.map(bed => {
                    const ipdP = IPD_PATIENTS.find(p => p.bed === bed.id);
                    return (
                      <div key={bed.id} style={{ width: '140px', padding: '12px', border: `1px solid ${bed.status === 'occupied' ? 'var(--color-border-strong)' : 'var(--color-border)'}`, borderRadius: '10px', borderLeft: `4px solid ${bed.status === 'occupied' ? 'var(--color-primary)' : bed.status === 'reserved' ? 'var(--status-warning-dot)' : 'var(--status-success-dot)'}`, background: bed.status === 'occupied' ? 'var(--color-primary-light)' : 'white' }}>
                        <div style={{ fontSize: '18px', fontWeight: 700, color: 'var(--color-primary)', marginBottom: '4px' }}>Rm {bed.room}</div>
                        <span className={`status-badge ${bed.status === 'occupied' ? 'info' : bed.status === 'reserved' ? 'warning' : 'success'}`} style={{ fontSize: '11px' }}>{bed.status}</span>
                        {ipdP && (
                          <div style={{ marginTop: '8px' }}>
                            <div style={{ fontSize: '12px', fontWeight: 500 }}>{ipdP.patient}</div>
                            <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Since {ipdP.admitted}</div>
                            <span className={`status-badge ${ipdP.status === 'critical' ? 'danger' : ipdP.status === 'stable' ? 'success' : 'info'}`} style={{ fontSize: '10px', marginTop: '4px' }}>{ipdP.status}</span>
                          </div>
                        )}
                        {bed.status === 'vacant' && (
                          <button className="btn btn-primary btn-sm" style={{ marginTop: '8px', width: '100%', justifyContent: 'center', fontSize: '11px' }} onClick={() => setShowAdmitModal(true)}>Assign</button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* NURSING TAB */}
      {activeTab === 'nursing' && (
        <div>
          <div className="info-strip">Nursing view — manage vitals, medications, meal confirmations, and patient care tasks for your assigned ward.</div>
          <div className="grid grid-2">
            {IPD_PATIENTS.map(p => {
              const sp = SHIFT_PATIENTS.find(x => x.id === p.id)!;
              return (
                <div key={p.id} className="card" style={{ borderLeft: `3px solid ${p.status === 'critical' ? 'var(--status-danger-dot)' : p.status === 'improving' ? 'var(--status-success-dot)' : 'var(--color-primary)'}` }}>
                  <div className="card-header">
                    <div>
                      <div style={{ fontWeight: 600 }}>{p.patient}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{p.ward}, Rm {p.room} · {p.wristband} · {p.doctor}</div>
                    </div>
                    <span className={`status-badge ${p.status === 'critical' ? 'danger' : p.status === 'stable' ? 'success' : p.status === 'improving' ? 'info' : 'warning'}`}>{p.status}</span>
                  </div>

                  {/* Last vitals */}
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                    {[
                      { l: 'Temp', v: `${sp.lastVitals.temp}°F`, warn: parseFloat(sp.lastVitals.temp) > 100 },
                      { l: 'BP', v: sp.lastVitals.bp, warn: false },
                      { l: 'Pulse', v: `${sp.lastVitals.pulse} bpm`, warn: sp.lastVitals.pulse > 110 },
                      { l: 'SpO₂', v: `${sp.lastVitals.spo2}%`, warn: sp.lastVitals.spo2 < 94 },
                    ].map((v, i) => (
                      <div key={i} style={{ flex: '1', minWidth: '68px', background: v.warn ? 'var(--status-danger-bg)' : 'var(--color-bg-page)', padding: '6px 8px', borderRadius: '6px', textAlign: 'center', border: v.warn ? '1px solid var(--status-danger-dot)' : 'none' }}>
                        <div style={{ fontSize: '10px', color: v.warn ? 'var(--status-danger-text)' : 'var(--color-text-secondary)' }}>{v.l}</div>
                        <div style={{ fontSize: '13px', fontWeight: 600, color: v.warn ? 'var(--status-danger-text)' : 'var(--color-text-primary)' }}>{v.v}</div>
                      </div>
                    ))}
                  </div>

                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                    <strong>Diet:</strong> {p.dietPlan}
                  </div>

                  {sp.pendingTasks > 0 && (
                    <div style={{ fontSize: '12px', color: 'var(--status-warning-text)', background: 'var(--status-warning-bg)', padding: '4px 10px', borderRadius: '6px', marginBottom: '8px' }}>
                      {sp.pendingTasks} pending task{sp.pendingTasks > 1 ? 's' : ''} (medication due)
                    </div>
                  )}

                  <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
                    <button className="btn btn-primary btn-sm" onClick={() => { setSelectedPatient(p); setVitals({ temp: '', bp: '', pulse: '', spo2: '', weight: '', notes: '' }); setShowVitalsModal(true); }}>Log vitals</button>
                    <button className="btn btn-secondary btn-sm" onClick={() => showToast(`Medication administered for ${p.patient}. Logged with timestamp.`)}>Log medication</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => showToast(`Meal delivery confirmed for ${p.patient}. Doctor notified.`)}>Confirm meal</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => showToast('Patient refused medication. Doctor notified.')}>Log refusal</button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* WARD ROUNDS TAB */}
      {activeTab === 'ward-rounds' && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <span className="section-title" style={{ marginBottom: 0 }}>
              {currentRole === 'doctor' ? 'My ward rounds today' : "Today's ward rounds"}
            </span>
            <button className="btn btn-primary btn-sm" onClick={() => { setSelectedPatient(visibleIPDPatients[0] || IPD_PATIENTS[0]); setShowWardRoundModal(true); }}>Log new round</button>
          </div>
          <div className="card">
            <div className="timeline">
              {[
                { time: '08:15', doctor: 'Dr. Anil Kapoor', patient: 'Rahul Sharma (Rm 402)', notes: 'Stable. ECG shows improvement. Continue Amlodipine + Losartan. Repeat ECG tomorrow morning. Physiotherapy to start from day 7.' },
                { time: '09:00', doctor: 'Dr. Meera Iyer', patient: 'Lakshmi Nair (Rm 103)', notes: 'SpO₂ improved to 95%. Reduced O₂ support from 4L to 2L. Antibiotics continuing. Consider step-down from nebulization if improvement sustains.' },
                { time: '09:30', doctor: 'Dr. Ravi Shankar', patient: 'Sunita Rao (ICU Rm 301)', notes: 'CRITICAL — MRI scheduled for 14:00. Increased Mannitol to 100mL q6h. Neuro exam done. GCS 9/15, stable. Family briefed.' },
                { time: '10:00', doctor: 'Dr. Sanjeev Kumar', patient: 'Arjun Patel (Rm 101)', notes: 'Post-op day 4. Wound clean. Starting passive physiotherapy today. Diet upgraded from liquid to soft. Target discharge day 7.' },
                { time: '10:45', doctor: 'Dr. Pooja Singh', patient: 'Mohammed Irfan (Rm 201)', notes: 'Typhoid markers improving. Temp down to 99.2°F. Continue Cefixime. Target discharge 2-3 days if afebrile for 48h.' },
              ].filter(r => currentRole !== 'doctor' || r.doctor === MY_DOCTOR_NAME).map((r, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-time">{r.time} · {r.doctor}</div>
                  <div className="timeline-content"><strong>{r.patient}</strong></div>
                  <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{r.notes}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* BILLING SUMMARY TAB */}
      {activeTab === 'billing-summary' && (
        <div>
          {visibleIPDPatients.map(p => (
            <div key={p.id} className="card" style={{ marginBottom: '12px' }}>
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600 }}>{p.patient} <span style={{ fontWeight: 400, color: 'var(--color-text-secondary)', fontSize: '13px' }}>· {p.ward}, Rm {p.room}</span></div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Admitted {p.admitted} · {p.doctor}</div>
                </div>
                {p.insurance && <span className="status-badge info">{p.insurer}</span>}
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginBottom: '12px' }}>
                {[{ l: 'Room charges', v: Math.round(p.runningBill * 0.35) }, { l: 'Nursing', v: Math.round(p.runningBill * 0.12) }, { l: 'Procedures', v: Math.round(p.runningBill * 0.45) }, { l: 'Misc', v: Math.round(p.runningBill * 0.08) }].map((item, j) => (
                  <div key={j} style={{ flex: '1', minWidth: '100px', background: 'var(--color-bg-page)', padding: '10px 12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{item.l}</div>
                    <div style={{ fontWeight: 600 }}>₹{item.v.toLocaleString()}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <div style={{ fontSize: '14px' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Total: </span><strong>₹{p.runningBill.toLocaleString()}</strong>
                  <span style={{ margin: '0 12px', color: 'var(--color-border)' }}>|</span>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Advance: </span><strong>₹{p.advance.toLocaleString()}</strong>
                  <span style={{ margin: '0 12px', color: 'var(--color-border)' }}>|</span>
                  <span style={{ color: 'var(--status-danger-text)' }}>Balance: </span><strong style={{ color: 'var(--status-danger-text)' }}>₹{(p.runningBill - p.advance).toLocaleString()}</strong>
                </div>
                <div className="flex gap-sm">
                  {p.insurance && <button className="btn btn-ghost btn-sm" onClick={() => showToast('Insurance claim updated with latest charges')}>Sync to claim</button>}
                  <button className="btn btn-secondary btn-sm" onClick={() => { setSelectedPatient(p); setShowDischargeModal(true); }}>Final bill</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* ── ADMIT MODAL ── */}
      {showAdmitModal && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Admit patient to IPD</span>
              <button className="modal-close" onClick={() => setShowAdmitModal(false)}>✕</button>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px', cursor: 'pointer', fontSize: '13px', padding: '8px 12px', background: 'var(--status-danger-bg)', borderRadius: '8px', color: 'var(--status-danger-text)' }}>
              <input type="checkbox" checked={admit.isEmergency} onChange={e => setAdmit({ ...admit, isEmergency: e.target.checked })} />
              Emergency admission — bypass normal flow, priority processing
            </label>
            <div className="two-col">
              <div className="form-group"><label className="form-label">Patient *</label>
                <select className="form-select"><option value="">Select patient</option>{PATIENTS.map(p => <option key={p.id} value={p.id}>{p.name} — {p.phone}</option>)}</select>
              </div>
              <div className="form-group"><label className="form-label">Admitting doctor *</label>
                <select className="form-select"><option value="">Select doctor</option>{DOCTORS.map(d => <option key={d.id}>{d.name} ({d.specialty})</option>)}</select>
              </div>
              <div className="form-group"><label className="form-label">Ward / bed *</label>
                <select className="form-select">
                  <option value="">Select available bed</option>
                  {BEDS.filter(b => b.status === 'vacant').map(b => <option key={b.id}>{b.ward} — Room {b.room} ({b.type})</option>)}
                </select>
              </div>
              <div className="form-group"><label className="form-label">Advance deposit (₹)</label>
                <input className="form-input" type="number" placeholder="Amount collected" />
              </div>
            </div>
            <div className="form-group"><label className="form-label">Admission reason / diagnosis</label>
              <textarea className="form-textarea" rows={2} placeholder="Primary diagnosis and reason for admission..." />
            </div>
            <div className="info-strip">On admission: Nursing team, dietary team, and insurance executive will be notified simultaneously. Wristband ID will be auto-generated.</div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAdmitModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Patient admitted. Nursing, dietary & insurance notified. Wristband ID generated.'); setShowAdmitModal(false); }}>Confirm admission</button>
            </div>
          </div>
        </div>
      )}

      {/* ── VITALS MODAL ── */}
      {showVitalsModal && selectedPatient && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Log vitals — {selectedPatient.patient}</span>
              <button className="modal-close" onClick={() => setShowVitalsModal(false)}>✕</button>
            </div>
            {/* Historical vitals */}
            <div className="table-wrap" style={{ marginBottom: '16px' }}>
              <table>
                <thead><tr><th>Time</th><th>Temp (°F)</th><th>BP</th><th>Pulse (bpm)</th><th>SpO₂ (%)</th><th>Notes</th></tr></thead>
                <tbody>
                  {[{ time: '08:00', temp: '98.6', bp: '130/85', pulse: '78', spo2: '97', notes: 'Morning round' }, { time: '12:00', temp: '99.2', bp: '128/82', pulse: '82', spo2: '96', notes: 'Post-lunch' }, { time: '16:00', temp: '99.8', bp: '135/90', pulse: '88', spo2: '95', notes: 'Slight temp rise' }].map((v, i) => (
                    <tr key={i}>
                      <td>{v.time}</td>
                      <td style={{ color: parseFloat(v.temp) > 100 ? 'var(--status-danger-text)' : 'inherit', fontWeight: parseFloat(v.temp) > 100 ? 600 : 400 }}>{v.temp}</td>
                      <td>{v.bp}</td>
                      <td>{v.pulse}</td>
                      <td style={{ color: parseInt(v.spo2) < 94 ? 'var(--status-danger-text)' : 'inherit' }}>{v.spo2}</td>
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{v.notes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="divider" />
            <div style={{ fontWeight: 500, marginBottom: '12px', fontSize: '14px' }}>New vitals entry</div>
            <div className="three-col">
              <div className="form-group"><label className="form-label">Temperature (°F)</label><input className="form-input" placeholder="98.6" value={vitals.temp} onChange={e => setVitals({ ...vitals, temp: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Blood pressure</label><input className="form-input" placeholder="120/80" value={vitals.bp} onChange={e => setVitals({ ...vitals, bp: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Pulse (bpm)</label><input className="form-input" placeholder="72" value={vitals.pulse} onChange={e => setVitals({ ...vitals, pulse: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">SpO₂ (%)</label><input className="form-input" placeholder="97" value={vitals.spo2} onChange={e => setVitals({ ...vitals, spo2: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Weight (kg)</label><input className="form-input" placeholder="68" value={vitals.weight} onChange={e => setVitals({ ...vitals, weight: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Notes</label><input className="form-input" placeholder="Any observations" value={vitals.notes} onChange={e => setVitals({ ...vitals, notes: e.target.value })} /></div>
            </div>
            {vitals.temp && isVitalAbnormal(vitals) && (
              <div className="alert alert-danger"><AlertTriangle size={14} /> Abnormal vitals detected — doctor will be notified with urgent alert requiring acknowledgement.</div>
            )}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowVitalsModal(false)}>Close</button>
              <button className="btn btn-primary" onClick={() => {
                const abnormal = isVitalAbnormal(vitals);
                showToast(abnormal ? 'Vitals logged. URGENT ALERT sent to doctor — abnormal values detected.' : 'Vitals logged and saved to patient record. Doctor notified.');
                setShowVitalsModal(false);
              }}>Log vitals</button>
            </div>
          </div>
        </div>
      )}

      {/* ── DISCHARGE MODAL ── */}
      {showDischargeModal && selectedPatient && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Discharge — {selectedPatient.patient}</span>
              <button className="modal-close" onClick={() => setShowDischargeModal(false)}>✕</button>
            </div>
            <div className="info-strip">
              Total bill: <strong>₹{selectedPatient.runningBill?.toLocaleString()}</strong> ·
              Advance paid: <strong>₹{selectedPatient.advance?.toLocaleString()}</strong> ·
              Balance due: <strong style={{ color: 'var(--status-danger-text)' }}>₹{((selectedPatient.runningBill || 0) - (selectedPatient.advance || 0)).toLocaleString()}</strong>
            </div>
            <div className="two-col">
              <div className="form-group"><label className="form-label">Final diagnosis</label><input className="form-input" defaultValue={selectedPatient.diagnosis} /></div>
              <div className="form-group"><label className="form-label">Total hospital stay</label><input className="form-input" defaultValue="5 days" readOnly /></div>
            </div>
            <div className="form-group"><label className="form-label">Discharge summary & treatment provided</label><textarea className="form-textarea" rows={3} placeholder="Summary of treatment, procedures performed, response to treatment..." /></div>
            <div className="form-group"><label className="form-label">Medications on discharge (home medications)</label><textarea className="form-textarea" rows={2} placeholder="List medications patient should continue at home with doses and duration..." /></div>
            <div className="two-col">
              <div className="form-group"><label className="form-label">Follow-up appointment date</label><input type="date" className="form-input" /></div>
              <div className="form-group"><label className="form-label">Special instructions</label><input className="form-input" placeholder="Activity restrictions, diet, etc." /></div>
            </div>
            <div className="form-group"><label className="form-label">Payment mode for balance</label>
              <select className="form-select"><option>Cash</option><option>Card</option><option>UPI</option><option>Insurance settlement (pending)</option></select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-danger btn-sm" onClick={() => { showToast('LAMA recorded. Patient signed LAMA form. Case closed.'); setShowDischargeModal(false); }}>LAMA</button>
              <button className="btn btn-secondary" onClick={() => setShowDischargeModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Discharge summary generated. Gate pass issued. Bed marked vacant. Summary sent to patient app. Insurance notified.'); setShowDischargeModal(false); }}>
                Generate discharge & gate pass
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── WARD ROUND MODAL ── */}
      {showWardRoundModal && selectedPatient && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Log ward round — {selectedPatient.patient}</span>
              <button className="modal-close" onClick={() => setShowWardRoundModal(false)}>✕</button>
            </div>
            <div className="form-group"><label className="form-label">Clinical observations</label><textarea className="form-textarea" rows={3} placeholder="Patient condition, examination findings, response to treatment..." /></div>
            <div className="form-group"><label className="form-label">Treatment changes</label><textarea className="form-textarea" rows={2} placeholder="Medication changes, new orders, procedure updates..." /></div>
            <div className="form-group"><label className="form-label">Diet / dietary changes</label><input className="form-input" placeholder="Any dietary plan changes (will notify kitchen)" /></div>
            <div className="info-strip">Any medication changes will auto-route to pharmacy. Lab orders will auto-route to lab. Dietary changes will notify kitchen for next meal.</div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowWardRoundModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Ward round logged. Relevant teams notified of changes.'); setShowWardRoundModal(false); }}>Save round notes</button>
            </div>
          </div>
        </div>
      )}

      {/* ── SHIFT HANDOVER MODAL ── */}
      {showHandoverModal && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Shift handover — Morning → Afternoon</span>
              <button className="modal-close" onClick={() => setShowHandoverModal(false)}>✕</button>
            </div>
            <div className="info-strip">Outgoing nurse must acknowledge each patient's status before the shift can be closed.</div>
            {SHIFT_PATIENTS.map(p => (
              <div key={p.id} style={{ border: '1px solid var(--color-border)', borderRadius: '8px', padding: '14px', marginBottom: '10px' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                  <div><div style={{ fontWeight: 600 }}>{p.patient} — Rm {p.room}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{p.diagnosis} · Last vitals: Temp {p.lastVitals.temp}°F · BP {p.lastVitals.bp} · SpO₂ {p.lastVitals.spo2}%</div>
                  </div>
                  <span className={`status-badge ${p.status === 'critical' ? 'danger' : p.status === 'stable' ? 'success' : 'info'}`}>{p.status}</span>
                </div>
                {p.pendingTasks > 0 && <div style={{ fontSize: '12px', color: 'var(--status-warning-text)', marginBottom: '8px' }}>⚠ {p.pendingTasks} pending task(s) to handover</div>}
                <button
                  className={`btn btn-sm ${handoverConfirmed.includes(p.id) ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => setHandoverConfirmed(c => c.includes(p.id) ? c.filter(x => x !== p.id) : [...c, p.id])}
                >
                  {handoverConfirmed.includes(p.id) ? <><CheckCircle size={13} /> Confirmed</> : 'Confirm handover'}
                </button>
              </div>
            ))}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowHandoverModal(false)}>Cancel</button>
              <button className="btn btn-primary"
                disabled={handoverConfirmed.length < SHIFT_PATIENTS.length}
                onClick={() => { showToast('Shift handover complete. Incoming nurse notified with full status summary.'); setShowHandoverModal(false); setHandoverConfirmed([]); }}>
                {handoverConfirmed.length < SHIFT_PATIENTS.length ? `Confirm all (${handoverConfirmed.length}/${SHIFT_PATIENTS.length})` : 'Complete handover'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
