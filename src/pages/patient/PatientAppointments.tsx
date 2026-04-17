import React, { useState } from 'react';
import { Calendar, Clock, ChevronRight, CheckCircle, Video, MapPin, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const SPECIALTIES = ['General Medicine', 'Cardiology', 'Neurology', 'Orthopedics', 'Dermatology', 'Gynecology', 'ENT', 'Ophthalmology'];

const DOCTORS_BY_SPECIALTY: Record<string, { name: string; fee: number; available: string[] }[]> = {
  'General Medicine': [
    { name: 'Dr. Anil Kapoor', fee: 500, available: ['09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM'] },
    { name: 'Dr. Meera Iyer', fee: 600, available: ['10:30 AM', '12:00 PM', '03:00 PM'] },
  ],
  'Cardiology': [
    { name: 'Dr. Rajesh Nambiar', fee: 1200, available: ['09:00 AM', '11:00 AM', '04:00 PM'] },
  ],
  'Neurology': [
    { name: 'Dr. Pradeep Menon', fee: 1500, available: ['10:00 AM', '02:00 PM'] },
  ],
};

const UPCOMING = [
  { doctor: 'Dr. Anil Kapoor', specialty: 'General Medicine', date: 'Apr 15, 2026', time: '10:30 AM', room: 'OPD Room 3', type: 'in-person', status: 'confirmed' },
];

const PAST = [
  { doctor: 'Dr. Anil Kapoor', specialty: 'General Medicine', date: 'Apr 14, 2026', time: '10:00 AM', type: 'in-person', status: 'completed', diagnosis: 'Viral fever, mild — prescribed rest and medications' },
  { doctor: 'Dr. Pradeep Menon', specialty: 'Neurology', date: 'Mar 28, 2026', time: '11:00 AM', type: 'in-person', status: 'completed', diagnosis: 'MRI ordered for headache evaluation' },
  { doctor: 'Dr. Anil Kapoor', specialty: 'General Medicine', date: 'Mar 10, 2026', time: '09:30 AM', type: 'teleconsult', status: 'completed', diagnosis: 'Upper respiratory infection — antibiotics prescribed' },
];

export default function PatientAppointments() {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past' | 'book'>('upcoming');
  const [step, setStep] = useState(1);
  const [booking, setBooking] = useState({ specialty: '', doctor: '', doctorFee: 0, date: '', time: '', type: 'in-person' });

  const doctorOptions = booking.specialty ? (DOCTORS_BY_SPECIALTY[booking.specialty] || []) : [];
  const selectedDoctor = doctorOptions.find(d => d.name === booking.doctor);
  const timeOptions = selectedDoctor?.available || [];

  const resetBooking = () => { setStep(1); setBooking({ specialty: '', doctor: '', doctorFee: 0, date: '', time: '', type: 'in-person' }); };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', background: '#F7FAFC', borderRadius: '10px', padding: '4px' }}>
        {(['upcoming', 'past', 'book'] as const).map(t => (
          <button key={t} onClick={() => { setActiveTab(t); resetBooking(); }} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: activeTab === t ? 'white' : 'transparent', color: activeTab === t ? '#1E5C52' : '#718096', fontWeight: activeTab === t ? 700 : 400, fontSize: '12px', cursor: 'pointer', boxShadow: activeTab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontFamily: 'inherit' }}>
            {t === 'book' ? '+ Book' : t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'upcoming' && (
        <div>
          {UPCOMING.map((apt, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div>
                  <div style={{ fontSize: '15px', fontWeight: 700, color: '#2D3748' }}>{apt.doctor}</div>
                  <div style={{ fontSize: '12px', color: '#718096' }}>{apt.specialty}</div>
                </div>
                <span style={{ background: '#F0FFF4', color: '#276749', fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', border: '1px solid #9AE6B4' }}>{apt.status}</span>
              </div>
              <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: '#4A5568', marginBottom: '12px' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Calendar size={12} />{apt.date}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={12} />{apt.time}</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><MapPin size={12} />{apt.room}</span>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button style={{ flex: 1, background: '#1E5C52', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => showToast('Check-in confirmed! Token #12 assigned.')}>Check in</button>
                <button style={{ flex: 1, background: 'white', color: '#4A5568', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }} onClick={() => showToast('Cancellation request submitted')}>Cancel</button>
              </div>
            </div>
          ))}
          {UPCOMING.length === 0 && (
            <div style={{ textAlign: 'center', padding: '40px 20px', color: '#A0AEC0' }}>
              <Calendar size={36} style={{ margin: '0 auto 12px', display: 'block', opacity: 0.4 }} />
              <p style={{ margin: 0, fontSize: '14px' }}>No upcoming appointments</p>
            </div>
          )}
          <button onClick={() => setActiveTab('book')} style={{ width: '100%', background: '#E6F4F1', color: '#1E5C52', border: '1px dashed #1E5C52', borderRadius: '12px', padding: '14px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'inherit', marginTop: '4px' }}>
            <Plus size={16} /> Book new appointment
          </button>
        </div>
      )}

      {activeTab === 'past' && (
        <div>
          {PAST.map((apt, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px' }}>
                <div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748' }}>{apt.doctor}</div>
                  <div style={{ fontSize: '12px', color: '#718096' }}>{apt.specialty}</div>
                </div>
                {apt.type === 'teleconsult'
                  ? <span style={{ background: '#EBF8FF', color: '#2B6CB0', fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '4px' }}><Video size={10} /> Video</span>
                  : <span style={{ background: '#EDF2F7', color: '#718096', fontSize: '11px', padding: '3px 10px', borderRadius: '20px' }}>In-person</span>
                }
              </div>
              <div style={{ fontSize: '12px', color: '#718096', marginBottom: '8px' }}>{apt.date} · {apt.time}</div>
              {apt.diagnosis && (
                <div style={{ background: '#F7FAFC', borderRadius: '8px', padding: '8px 10px', fontSize: '12px', color: '#4A5568', fontStyle: 'italic' }}>"{apt.diagnosis}"</div>
              )}
              <button style={{ marginTop: '10px', background: 'none', border: 'none', color: '#1E5C52', fontSize: '12px', fontWeight: 600, cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'inherit' }} onClick={() => showToast('Prescription PDF downloaded')}>View prescription <ChevronRight size={12} /></button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'book' && (
        <div>
          {/* Step indicator */}
          <div style={{ display: 'flex', alignItems: 'center', marginBottom: '20px' }}>
            {[1, 2, 3, 4].map((s, i) => (
              <React.Fragment key={s}>
                <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: step >= s ? '#1E5C52' : '#E2E8F0', color: step >= s ? 'white' : '#A0AEC0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', fontWeight: 700, flexShrink: 0 }}>
                  {step > s ? <CheckCircle size={14} /> : s}
                </div>
                {i < 3 && <div style={{ flex: 1, height: '2px', background: step > s ? '#1E5C52' : '#E2E8F0' }} />}
              </React.Fragment>
            ))}
          </div>
          <div style={{ fontSize: '11px', color: '#718096', display: 'flex', justifyContent: 'space-between', marginTop: '-14px', marginBottom: '20px' }}>
            <span>Specialty</span><span>Doctor</span><span style={{ marginLeft: '-8px' }}>Date/Time</span><span>Confirm</span>
          </div>

          {step === 1 && (
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748', marginBottom: '12px' }}>Select Specialty</div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {SPECIALTIES.map(s => (
                  <button key={s} onClick={() => { setBooking({ ...booking, specialty: s, doctor: '', doctorFee: 0 }); setStep(2); }}
                    style={{ background: 'white', border: `1px solid ${booking.specialty === s ? '#1E5C52' : '#E2E8F0'}`, borderRadius: '10px', padding: '12px 10px', fontSize: '12px', fontWeight: 500, color: booking.specialty === s ? '#1E5C52' : '#4A5568', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748', marginBottom: '4px' }}>Select Doctor</div>
              <div style={{ fontSize: '12px', color: '#718096', marginBottom: '12px' }}>{booking.specialty}</div>
              {doctorOptions.length > 0 ? doctorOptions.map(d => (
                <button key={d.name} onClick={() => { setBooking({ ...booking, doctor: d.name, doctorFee: d.fee }); setStep(3); }}
                  style={{ width: '100%', background: 'white', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '14px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer', fontFamily: 'inherit' }}>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748' }}>{d.name}</div>
                    <div style={{ fontSize: '11px', color: '#718096', marginTop: '2px' }}>{d.available.length} slots today</div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E5C52' }}>₹{d.fee}</div>
                    <div style={{ fontSize: '11px', color: '#A0AEC0' }}>per visit</div>
                  </div>
                </button>
              )) : (
                <div style={{ textAlign: 'center', padding: '20px', color: '#A0AEC0', fontSize: '13px' }}>No doctors available for this specialty yet.</div>
              )}
              <button onClick={() => setStep(1)} style={{ background: 'none', border: 'none', color: '#718096', fontSize: '12px', cursor: 'pointer', padding: '8px 0', fontFamily: 'inherit' }}>← Back</button>
            </div>
          )}

          {step === 3 && (
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748', marginBottom: '4px' }}>Select Date & Time</div>
              <div style={{ fontSize: '12px', color: '#718096', marginBottom: '12px' }}>{booking.doctor}</div>
              <div style={{ marginBottom: '16px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#4A5568', display: 'block', marginBottom: '6px' }}>Date</label>
                <input type="date" value={booking.date} onChange={e => setBooking({ ...booking, date: e.target.value })}
                  style={{ width: '100%', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '10px 12px', fontSize: '13px', fontFamily: 'inherit', outline: 'none', boxSizing: 'border-box' }} />
              </div>
              <div style={{ marginBottom: '20px' }}>
                <label style={{ fontSize: '12px', fontWeight: 600, color: '#4A5568', display: 'block', marginBottom: '8px' }}>Available Slots</label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                  {timeOptions.map(t => (
                    <button key={t} onClick={() => setBooking({ ...booking, time: t })}
                      style={{ background: booking.time === t ? '#1E5C52' : 'white', color: booking.time === t ? 'white' : '#4A5568', border: `1px solid ${booking.time === t ? '#1E5C52' : '#E2E8F0'}`, borderRadius: '8px', padding: '9px', fontSize: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                      {t}
                    </button>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setStep(2)} style={{ flex: 1, background: '#F7FAFC', color: '#4A5568', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Back</button>
                <button onClick={() => { if (booking.date && booking.time) setStep(4); else showToast('Please select date and time'); }}
                  style={{ flex: 2, background: '#1E5C52', color: 'white', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Continue</button>
              </div>
            </div>
          )}

          {step === 4 && (
            <div>
              <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748', marginBottom: '16px' }}>Confirm Appointment</div>
              <div style={{ background: '#F7FAFC', borderRadius: '12px', padding: '16px', marginBottom: '20px' }}>
                {[
                  ['Specialty', booking.specialty],
                  ['Doctor', booking.doctor],
                  ['Date', booking.date || 'Not selected'],
                  ['Time', booking.time],
                  ['Consultation fee', `₹${booking.doctorFee}`],
                  ['Type', 'In-person OPD'],
                ].map(([label, value]) => (
                  <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', borderBottom: '1px solid #EDF2F7', fontSize: '13px' }}>
                    <span style={{ color: '#718096' }}>{label}</span>
                    <span style={{ fontWeight: 600, color: '#2D3748' }}>{value}</span>
                  </div>
                ))}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button onClick={() => setStep(3)} style={{ flex: 1, background: '#F7FAFC', color: '#4A5568', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '11px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Back</button>
                <button onClick={() => { showToast('Appointment booked! Confirmation sent to 9765432109.'); setActiveTab('upcoming'); resetBooking(); }}
                  style={{ flex: 2, background: '#1E5C52', color: 'white', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Confirm & Book</button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
