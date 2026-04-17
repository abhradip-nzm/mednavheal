import React, { useState, useEffect } from 'react';
import { Calendar, FileText, Pill, CreditCard, Activity, Heart, Thermometer, Droplets, MessageSquare, CheckCircle, Clock } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface PatientHomeProps {
  onNavigate: (tab: string) => void;
}

export default function PatientHome({ onNavigate }: PatientHomeProps) {
  const { showToast } = useApp();

  // Live queue token countdown simulation
  const [queuePos, setQueuePos] = useState(3);
  const [waitMin, setWaitMin] = useState(12);
  useEffect(() => {
    const timer = setInterval(() => {
      setQueuePos(p => Math.max(0, p - 1));
      setWaitMin(m => Math.max(0, m - 4));
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  const vitals = [
    { label: 'Heart Rate', value: '78', unit: 'bpm', icon: Heart, color: '#E53E3E' },
    { label: 'Temperature', value: '98.4', unit: '°F', icon: Thermometer, color: '#DD6B20' },
    { label: 'Blood Pressure', value: '118/76', unit: 'mmHg', icon: Activity, color: '#1E5C52' },
    { label: 'Blood Oxygen', value: '99', unit: '%', icon: Droplets, color: '#2B6CB0' },
  ];

  const notifications = [
    { text: 'Lab report (MRI Brain) is ready to view', time: '2 hrs ago', type: 'info' },
    { text: 'Appointment with Dr. Anil Kapoor tomorrow at 10:30 AM', time: '5 hrs ago', type: 'warning' },
    { text: 'Reminder: Take Paracetamol 500mg at 8:00 PM', time: '1 day ago', type: 'success' },
  ];

  return (
    <div>
      {/* WhatsApp Check-in badge */}
      <div style={{ background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: '10px', padding: '10px 12px', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
        <MessageSquare size={16} color="#25D366" />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: '12px', fontWeight: 700, color: '#276749' }}>Checked in via WhatsApp</div>
          <div style={{ fontSize: '11px', color: '#4A5568' }}>Token pre-assigned · Vitals form pre-loaded · Appointment ID APT-2026-112</div>
        </div>
        <CheckCircle size={16} color="#38A169" />
      </div>

      {/* Live OPD Queue Token */}
      <div style={{ background: '#1A202C', borderRadius: '14px', padding: '16px', marginBottom: '16px', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', top: -10, right: -10, width: '80px', height: '80px', background: 'rgba(255,255,255,0.03)', borderRadius: '50%' }} />
        <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', marginBottom: '8px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: queuePos === 0 ? '#F6AD55' : '#48BB78', animation: 'pulse 1.5s infinite' }} />
          Live OPD Queue Token
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '36px', fontWeight: 800, color: '#48BB78', fontFamily: 'monospace', lineHeight: 1 }}>L002</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginTop: '3px' }}>Dr. Anil Kapoor</div>
          </div>
          <div style={{ flex: 1 }}>
            {queuePos > 0 ? (
              <>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'rgba(255,255,255,0.9)', marginBottom: '6px' }}>{queuePos} patient{queuePos > 1 ? 's' : ''} ahead · Est. {waitMin} min</div>
                <div style={{ background: 'rgba(255,255,255,0.08)', borderRadius: '6px', height: '6px', overflow: 'hidden', marginBottom: '6px' }}>
                  <div style={{ height: '100%', width: `${((5 - queuePos) / 5) * 100}%`, background: '#48BB78', borderRadius: '6px', transition: 'width 0.8s' }} />
                </div>
                <div style={{ display: 'flex', gap: '8px' }}>
                  <div style={{ background: 'rgba(72,187,120,0.15)', border: '1px solid rgba(72,187,120,0.3)', borderRadius: '6px', padding: '3px 8px', fontSize: '10px', color: '#48BB78' }}>
                    <CheckCircle size={9} style={{ display: 'inline', marginRight: '3px' }} />Vitals captured by nurse
                  </div>
                </div>
              </>
            ) : (
              <div style={{ background: '#F6AD5520', border: '1px solid #F6AD5540', borderRadius: '8px', padding: '8px 12px' }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#F6AD55', marginBottom: '2px' }}>You are next!</div>
                <div style={{ fontSize: '11px', color: 'rgba(255,255,255,0.6)' }}>Proceed to OPD Room 3</div>
              </div>
            )}
          </div>
          <div style={{ textAlign: 'center' }}>
            <Clock size={16} color="rgba(255,255,255,0.4)" style={{ marginBottom: '3px' }} />
            <div style={{ fontSize: '18px', fontWeight: 700, color: 'white' }}>{waitMin}</div>
            <div style={{ fontSize: '9px', color: 'rgba(255,255,255,0.4)' }}>min wait</div>
          </div>
        </div>
        <style>{`@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.4; } }`}</style>
      </div>

      {/* Health Card */}
      <div style={{
        background: 'linear-gradient(135deg, #1E5C52 0%, #2D8073 100%)',
        borderRadius: '16px',
        padding: '20px',
        color: 'white',
        marginBottom: '20px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: -20, right: -20, width: '120px', height: '120px', background: 'rgba(255,255,255,0.06)', borderRadius: '50%' }} />
        <div style={{ position: 'absolute', bottom: -30, right: 30, width: '80px', height: '80px', background: 'rgba(255,255,255,0.04)', borderRadius: '50%' }} />
        <div style={{ fontSize: '11px', opacity: 0.7, marginBottom: '4px', letterSpacing: '0.5px', textTransform: 'uppercase' }}>Patient ID</div>
        <div style={{ fontSize: '13px', fontWeight: 700, fontFamily: 'monospace', marginBottom: '12px', letterSpacing: '1px' }}>P002 · MedNavHeal</div>
        <div style={{ fontSize: '20px', fontWeight: 700, marginBottom: '2px' }}>Priya Mehta</div>
        <div style={{ fontSize: '12px', opacity: 0.75, marginBottom: '16px' }}>28y · Female · A+ · Self-pay</div>
        <div style={{ display: 'flex', gap: '20px', fontSize: '12px' }}>
          <div><div style={{ opacity: 0.6, marginBottom: '2px' }}>Phone</div><div style={{ fontWeight: 600 }}>9765432109</div></div>
          <div><div style={{ opacity: 0.6, marginBottom: '2px' }}>Last visit</div><div style={{ fontWeight: 600 }}>Apr 14, 2026</div></div>
          <div><div style={{ opacity: 0.6, marginBottom: '2px' }}>Doctor</div><div style={{ fontWeight: 600 }}>Dr. A. Kapoor</div></div>
        </div>
      </div>

      {/* Quick Actions */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '20px' }}>
        {[
          { label: 'Book Appointment', icon: Calendar, color: '#1E5C52', bg: '#E6F4F1', tab: 'appointments' },
          { label: 'My Records', icon: FileText, color: '#2B6CB0', bg: '#EBF8FF', tab: 'records' },
          { label: 'My Medicines', icon: Pill, color: '#6B46C1', bg: '#FAF5FF', tab: 'pharmacy' },
          { label: 'Pay Bills', icon: CreditCard, color: '#C05621', bg: '#FFFAF0', tab: 'bills' },
        ].map((action, i) => (
          <button
            key={i}
            onClick={() => onNavigate(action.tab)}
            style={{
              background: action.bg,
              border: `1px solid ${action.color}22`,
              borderRadius: '12px',
              padding: '16px',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'transform 0.1s',
            }}
          >
            <div style={{ width: '36px', height: '36px', background: `${action.color}18`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <action.icon size={18} color={action.color} />
            </div>
            <span style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748' }}>{action.label}</span>
          </button>
        ))}
      </div>

      {/* Current Vitals */}
      <div style={{ marginBottom: '20px' }}>
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#2D3748', marginBottom: '12px' }}>Latest Vitals <span style={{ fontSize: '11px', fontWeight: 400, color: '#718096' }}>— Apr 14, 2026</span></div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
          {vitals.map((v, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                <v.icon size={14} color={v.color} />
                <span style={{ fontSize: '11px', color: '#718096' }}>{v.label}</span>
              </div>
              <div style={{ fontSize: '18px', fontWeight: 700, color: '#2D3748' }}>{v.value} <span style={{ fontSize: '11px', fontWeight: 400, color: '#A0AEC0' }}>{v.unit}</span></div>
            </div>
          ))}
        </div>
      </div>

      {/* Next Appointment */}
      <div style={{ background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: '12px', padding: '14px', marginBottom: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
          <Calendar size={14} color="#276749" />
          <span style={{ fontSize: '12px', fontWeight: 700, color: '#276749', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Next Appointment</span>
        </div>
        <div style={{ fontSize: '15px', fontWeight: 600, color: '#2D3748', marginBottom: '2px' }}>Dr. Anil Kapoor — General Medicine</div>
        <div style={{ fontSize: '12px', color: '#4A5568' }}>Tomorrow, Apr 15 · 10:30 AM · OPD Room 3</div>
        <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
          <button style={{ flex: 1, background: '#276749', color: 'white', border: 'none', borderRadius: '8px', padding: '8px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }} onClick={() => showToast('Appointment confirmed')}>Confirm</button>
          <button style={{ flex: 1, background: 'white', color: '#276749', border: '1px solid #9AE6B4', borderRadius: '8px', padding: '8px', fontSize: '12px', fontWeight: 600, cursor: 'pointer' }} onClick={() => showToast('Reschedule request sent')}>Reschedule</button>
        </div>
      </div>

      {/* Recent Notifications */}
      <div>
        <div style={{ fontSize: '14px', fontWeight: 700, color: '#2D3748', marginBottom: '12px' }}>Recent Updates</div>
        {notifications.map((n, i) => (
          <div key={i} style={{ display: 'flex', gap: '12px', padding: '10px 0', borderBottom: i < notifications.length - 1 ? '1px solid #EDF2F7' : 'none' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: n.type === 'info' ? '#3182CE' : n.type === 'warning' ? '#D69E2E' : '#38A169', marginTop: '6px', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', color: '#2D3748', lineHeight: 1.4 }}>{n.text}</div>
              <div style={{ fontSize: '11px', color: '#A0AEC0', marginTop: '2px' }}>{n.time}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
