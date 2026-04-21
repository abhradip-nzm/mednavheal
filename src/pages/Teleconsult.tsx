import React, { useState } from 'react';
import { Video, Globe, Calendar, Clock, Plus } from 'lucide-react';
import { TELECONSULTS, DOCTORS, PATIENTS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function Teleconsult() {
  const { showToast, currentRole } = useApp();
  const canBook = currentRole === 'admin' || currentRole === 'front-desk' || currentRole === 'doctor';
  const canJoinCall = currentRole === 'doctor'; // Only the treating doctor joins the call; admin manages bookings, not calls
  const [activeTab, setActiveTab] = useState('upcoming');
  const [showBookModal, setShowBookModal] = useState(false);
  const [showConsultModal, setShowConsultModal] = useState(false);
  const [selectedConsult, setSelectedConsult] = useState<any>(null);
  const [booking, setBooking] = useState({ patient: '', doctor: '', date: '', time: '', type: 'domestic' });

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Teleconsultation</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Domestic & international video consultations</p>
        </div>
        {canBook && <button className="btn btn-primary" onClick={() => setShowBookModal(true)}><Plus size={16} /> Book teleconsult</button>}
        {!canBook && <span className="status-badge info">View only</span>}
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Upcoming today', value: TELECONSULTS.filter(t => t.status === 'upcoming').length, icon: Clock },
          { label: 'Completed this week', value: 12, icon: Video },
          { label: 'International patients', value: 3, icon: Globe },
          { label: 'Revenue (teleconsult)', value: '₹18,600', icon: Calendar },
        ].map((m, i) => (
          <div key={i} className="metric-card">
            <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
              <span className="metric-label">{m.label}</span>
              <m.icon size={16} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className="metric-value">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['upcoming', 'completed', 'international'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'upcoming' && (
        <div className="grid grid-2">
          {TELECONSULTS.filter(t => t.status === 'upcoming').map(tc => (
            <div key={tc.id} className="card">
              <div className="flex items-center justify-between" style={{ marginBottom: '12px' }}>
                <div className="flex items-center gap-md">
                  <div style={{ width: '44px', height: '44px', background: tc.type === 'international' ? 'var(--status-info-bg)' : 'var(--color-primary-light)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {tc.type === 'international' ? <Globe size={20} style={{ color: 'var(--status-info-text)' }} /> : <Video size={20} style={{ color: 'var(--color-primary)' }} />}
                  </div>
                  <div>
                    <div style={{ fontWeight: 600 }}>{tc.patient}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{tc.country}</div>
                  </div>
                </div>
                <span className={`status-badge ${tc.type === 'international' ? 'info' : 'success'}`}>{tc.type}</span>
              </div>
              <div style={{ fontSize: '13px', marginBottom: '12px' }}>
                <div className="flex gap-md" style={{ flexWrap: 'wrap' }}>
                  <span><strong>Doctor:</strong> {tc.doctor}</span>
                  <span><strong>Specialty:</strong> {tc.specialty}</span>
                </div>
                <div className="flex gap-md" style={{ marginTop: '4px' }}>
                  <span><Calendar size={12} style={{ display: 'inline' }} /> {tc.date}</span>
                  <span><Clock size={12} style={{ display: 'inline' }} /> {tc.time}</span>
                  <span style={{ fontWeight: 600 }}>{tc.currency ? `${tc.currency} ${tc.fee}` : `₹${tc.fee}`}</span>
                </div>
              </div>
              <div className="flex gap-sm">
                {canJoinCall ? (
                  <button className="btn btn-primary btn-sm" onClick={() => { setSelectedConsult(tc); setShowConsultModal(true); }}>
                    <Video size={14} /> Join call
                  </button>
                ) : (
                  <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)', padding: '4px 0', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Video size={12} /> Doctor joins the call
                  </span>
                )}
                <button className="btn btn-secondary btn-sm" onClick={() => showToast('Reminder sent to patient')}>Send reminder</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'completed' && (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Patient</th><th>Country</th><th>Doctor</th><th>Date</th><th>Fee</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {TELECONSULTS.filter(t => t.status === 'completed').map(tc => (
                  <tr key={tc.id}>
                    <td style={{ fontWeight: 500 }}>{tc.patient}</td>
                    <td>{tc.country}</td>
                    <td>{tc.doctor}</td>
                    <td>{tc.date}</td>
                    <td style={{ fontWeight: 600 }}>{tc.currency ? `${tc.currency} ${tc.fee}` : `₹${tc.fee}`}</td>
                    <td><span className="status-badge success">Completed</span></td>
                    <td><button className="btn btn-ghost btn-sm" onClick={() => showToast('Consultation summary opened')}>View summary</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'international' && (
        <div>
          <div className="info-strip">International patients can upload FHIR-compatible records before the consultation. Prescriptions are generated in FHIR format for cross-border sharing.</div>
          <div className="grid grid-2">
            {TELECONSULTS.filter(t => t.type === 'international').map(tc => (
              <div key={tc.id} className="card">
                <div className="card-header">
                  <div>
                    <div style={{ fontWeight: 600 }}>{tc.patient} <Globe size={14} style={{ display: 'inline', color: 'var(--status-info-text)' }} /></div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{tc.country} · {tc.doctor}</div>
                  </div>
                  <span className={`status-badge ${tc.status === 'upcoming' ? 'info' : 'success'}`}>{tc.status}</span>
                </div>
                <div style={{ fontSize: '13px', marginBottom: '12px' }}>
                  {tc.date} at {tc.time} · <strong>{tc.currency} {tc.fee}</strong>
                </div>
                <div className="flex gap-sm">
                  <button className="btn btn-secondary btn-sm" onClick={() => showToast('Pre-consultation checklist sent')}>Send checklist</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast('FHIR export generated')}>FHIR export</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Book Modal */}
      {showBookModal && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Book teleconsultation</span>
              <button className="modal-close" onClick={() => setShowBookModal(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Patient type</label>
              <div className="pill-tabs" style={{ marginBottom: '8px' }}>
                {['domestic', 'international'].map(t => <button key={t} className={`pill-tab ${booking.type === t ? 'active' : ''}`} onClick={() => setBooking({ ...booking, type: t })}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>)}
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Patient</label>
              <select className="form-select">
                <option value="">Search patient...</option>
                {PATIENTS.map(p => <option key={p.id}>{p.name} — {p.phone}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Doctor / specialty</label>
              <select className="form-select">
                <option value="">Select doctor</option>
                {DOCTORS.map(d => <option key={d.id}>{d.name} ({d.specialty}) — Fee: ₹{d.fee}</option>)}
              </select>
            </div>
            <div className="two-col">
              <div className="form-group">
                <label className="form-label">Date</label>
                <input type="date" className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Time slot</label>
                <select className="form-select">
                  <option>09:00 AM</option><option>10:00 AM</option><option>11:00 AM</option><option>02:00 PM</option><option>03:00 PM</option><option>04:00 PM</option>
                </select>
              </div>
            </div>
            {booking.type === 'international' && (
              <div className="info-strip">Patient will be prompted to upload prior medical records before the call. Prescription will be generated in FHIR format.</div>
            )}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowBookModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Teleconsult booked. Video link sent to patient and doctor.'); setShowBookModal(false); }}>Book & send invite</button>
            </div>
          </div>
        </div>
      )}

      {/* Consult Modal (simulated call) */}
      {showConsultModal && selectedConsult && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Video consultation — {selectedConsult.patient}</span>
              <button className="modal-close" onClick={() => setShowConsultModal(false)}>✕</button>
            </div>
            <div style={{ background: '#1B1C1B', borderRadius: '8px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
              <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)' }}>
                <Video size={40} style={{ marginBottom: '8px' }} />
                <p style={{ fontSize: '14px' }}>Video feed (simulated) — {selectedConsult.patient} connected</p>
              </div>
            </div>
            <div className="two-col">
              <div className="form-group">
                <label className="form-label">Diagnosis</label>
                <input className="form-input" placeholder="Enter diagnosis..." />
              </div>
              <div className="form-group">
                <label className="form-label">Prescription (drug, dose, freq)</label>
                <input className="form-input" placeholder="e.g. Amoxicillin 500mg TDS 5 days" />
              </div>
            </div>
            <div className="form-group">
              <label className="form-label">Consultation notes</label>
              <textarea className="form-textarea" rows={3} placeholder="Clinical findings and recommendations..." />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary btn-sm" onClick={() => showToast('Lab home-collection order created')}>Order lab tests</button>
              <button className="btn btn-secondary btn-sm" onClick={() => showToast('Follow-up scheduled')}>Schedule follow-up</button>
              <button className="btn btn-danger btn-sm" onClick={() => { showToast('Consultation ended. Summary sent to patient.'); setShowConsultModal(false); }}>End call & save</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
