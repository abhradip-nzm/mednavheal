import React, { useState } from 'react';
import { Pill, Clock, CheckCircle, Bell, Package, Zap, CreditCard, ArrowRight } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const ACTIVE_MEDICATIONS = [
  {
    name: 'Paracetamol 500mg',
    instructions: '1 tablet every 8 hours after food',
    schedule: ['08:00 AM', '02:00 PM', '08:00 PM'],
    taken: ['08:00 AM', '02:00 PM'],
    color: '#E6F4F1',
    textColor: '#1E5C52',
    daysLeft: 3,
    rx: 'RX002',
  },
  {
    name: 'Cetirizine 10mg',
    instructions: '1 tablet at bedtime',
    schedule: ['10:00 PM'],
    taken: [],
    color: '#FAF5FF',
    textColor: '#6B46C1',
    daysLeft: 3,
    rx: 'RX002',
  },
  {
    name: 'ORS Sachet',
    instructions: '1 sachet in 1L water, sip throughout the day',
    schedule: ['Morning', 'Afternoon', 'Evening'],
    taken: ['Morning', 'Afternoon'],
    color: '#FFFAF0',
    textColor: '#C05621',
    daysLeft: 5,
    rx: 'RX002',
  },
];

const ORDER_HISTORY = [
  { id: 'ORD-201', rx: 'RX002', date: 'Apr 14, 2026', items: 'Paracetamol 500mg × 15, Cetirizine 10mg × 5, ORS × 5', status: 'dispensed', amount: 680 },
  { id: 'ORD-198', rx: 'RX001', date: 'Mar 10, 2026', items: 'Amoxicillin 500mg × 21, Cough syrup 100mL', status: 'dispensed', amount: 420 },
];

export default function PatientPharmacy() {
  const { showToast } = useApp();
  const [reminders, setReminders] = useState<Record<string, boolean>>({ 'Paracetamol 500mg': true, 'Cetirizine 10mg': true, 'ORS Sachet': false });
  const [activeTab, setActiveTab] = useState<'medications' | 'orders'>('medications');

  const toggleReminder = (name: string) => {
    setReminders(r => ({ ...r, [name]: !r[name] }));
    showToast(reminders[name] ? 'Reminder turned off' : 'Reminder set!');
  };

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', background: '#F7FAFC', borderRadius: '10px', padding: '4px' }}>
        {(['medications', 'orders'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: activeTab === t ? 'white' : 'transparent', color: activeTab === t ? '#1E5C52' : '#718096', fontWeight: activeTab === t ? 700 : 400, fontSize: '12px', cursor: 'pointer', boxShadow: activeTab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontFamily: 'inherit' }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'medications' && (
        <div>
          {/* Auto-triggered pharmacy journey */}
          <div style={{ background: 'linear-gradient(135deg, #276749, #1E5C52)', borderRadius: '12px', padding: '14px', marginBottom: '14px', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
              <Zap size={14} color="#48BB78" />
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#9AE6B4', letterSpacing: '0.3px' }}>Smart Pharmacy — Auto-triggered on prescription save</span>
            </div>
            <div style={{ display: 'flex', gap: '4px', alignItems: 'center', overflowX: 'auto', paddingBottom: '4px' }}>
              {[
                { label: 'Rx finalised', done: true },
                { label: 'Order pushed', done: true },
                { label: 'Bill sent', done: true },
                { label: 'Paid online', done: true },
                { label: 'Packing', done: true },
                { label: 'Ready', done: false },
              ].map((step, i, arr) => (
                <React.Fragment key={i}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', flexShrink: 0 }}>
                    <div style={{ width: '22px', height: '22px', borderRadius: '50%', background: step.done ? '#48BB78' : 'rgba(255,255,255,0.15)', border: `2px solid ${step.done ? '#48BB78' : 'rgba(255,255,255,0.2)'}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      {step.done ? <CheckCircle size={12} color="white" /> : <Clock size={10} color="rgba(255,255,255,0.5)" />}
                    </div>
                    <div style={{ fontSize: '9px', color: step.done ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.35)', textAlign: 'center', width: '44px' }}>{step.label}</div>
                  </div>
                  {i < arr.length - 1 && <div style={{ width: '16px', height: '2px', background: step.done ? '#48BB78' : 'rgba(255,255,255,0.1)', flexShrink: 0, marginBottom: '12px' }} />}
                </React.Fragment>
              ))}
            </div>
            <div style={{ marginTop: '8px', background: 'rgba(246,173,85,0.2)', border: '1px solid rgba(246,173,85,0.4)', borderRadius: '8px', padding: '7px 10px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Bell size={12} color="#F6AD55" />
              <div style={{ flex: 1, fontSize: '11px', color: 'rgba(255,255,255,0.85)' }}>Medication pack will be ready in ~10 min — you'll be notified</div>
              <button onClick={() => showToast('You\'ll be notified when medicines are ready for pickup!')} style={{ background: 'rgba(246,173,85,0.3)', border: '1px solid rgba(246,173,85,0.5)', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: '#F6AD55', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit', whiteSpace: 'nowrap' }}>Notify me</button>
            </div>
          </div>

          {/* Today's schedule summary */}
          <div style={{ background: '#1E5C52', borderRadius: '12px', padding: '14px 16px', marginBottom: '16px', color: 'white' }}>
            <div style={{ fontSize: '12px', opacity: 0.75, marginBottom: '6px' }}>Today's medication schedule</div>
            <div style={{ display: 'flex', gap: '16px' }}>
              {[
                { label: 'Total doses', value: ACTIVE_MEDICATIONS.reduce((s, m) => s + m.schedule.length, 0) },
                { label: 'Taken', value: ACTIVE_MEDICATIONS.reduce((s, m) => s + m.taken.length, 0) },
                { label: 'Remaining', value: ACTIVE_MEDICATIONS.reduce((s, m) => s + m.schedule.length - m.taken.length, 0) },
              ].map((stat, i) => (
                <div key={i}>
                  <div style={{ fontSize: '20px', fontWeight: 700 }}>{stat.value}</div>
                  <div style={{ fontSize: '11px', opacity: 0.7 }}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {ACTIVE_MEDICATIONS.map((med, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px 16px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                  <div style={{ width: '36px', height: '36px', background: med.color, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Pill size={16} color={med.textColor} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748' }}>{med.name}</div>
                    <div style={{ fontSize: '11px', color: '#718096' }}>{med.instructions}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontSize: '11px', color: '#A0AEC0' }}>{med.daysLeft}d left</span>
                  <button
                    onClick={() => toggleReminder(med.name)}
                    style={{ background: reminders[med.name] ? '#E6F4F1' : '#F7FAFC', border: 'none', borderRadius: '6px', padding: '4px 8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Bell size={12} color={reminders[med.name] ? '#1E5C52' : '#A0AEC0'} />
                  </button>
                </div>
              </div>

              {/* Dose tracker */}
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {med.schedule.map((slot, j) => {
                  const taken = med.taken.includes(slot);
                  return (
                    <div key={j} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: taken ? '#F0FFF4' : '#F7FAFC', border: `1px solid ${taken ? '#9AE6B4' : '#E2E8F0'}`, borderRadius: '8px', padding: '5px 10px', fontSize: '11px', color: taken ? '#276749' : '#718096' }}>
                      {taken ? <CheckCircle size={11} color="#276749" /> : <Clock size={11} />}
                      {slot}
                    </div>
                  );
                })}
              </div>

              {/* Mark dose taken */}
              {med.taken.length < med.schedule.length && (
                <button
                  onClick={() => showToast(`${med.name} — dose marked as taken`)}
                  style={{ marginTop: '10px', width: '100%', background: '#F0FFF4', color: '#276749', border: '1px solid #9AE6B4', borderRadius: '8px', padding: '8px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                  Mark next dose as taken
                </button>
              )}
            </div>
          ))}

          <div style={{ background: '#FFFAF0', border: '1px solid #F6AD55', borderRadius: '10px', padding: '12px', marginTop: '4px' }}>
            <div style={{ fontSize: '12px', fontWeight: 600, color: '#C05621', marginBottom: '4px' }}>Prescription expiry reminder</div>
            <div style={{ fontSize: '12px', color: '#744210' }}>RX002 expires on Apr 19, 2026. If you need a refill, book an appointment with Dr. Anil Kapoor.</div>
          </div>
        </div>
      )}

      {activeTab === 'orders' && (
        <div>
          <button
            onClick={() => showToast('Order placed at hospital pharmacy. Ready for pickup tomorrow.')}
            style={{ width: '100%', background: '#1E5C52', color: 'white', border: 'none', borderRadius: '10px', padding: '13px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'inherit', marginBottom: '16px' }}>
            <Package size={15} /> Order from pharmacy
          </button>

          {ORDER_HISTORY.map((order, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px 16px', marginBottom: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                <div>
                  <div style={{ fontSize: '12px', fontFamily: 'monospace', color: '#718096', marginBottom: '2px' }}>{order.id} · {order.rx}</div>
                  <div style={{ fontSize: '11px', color: '#A0AEC0' }}>{order.date}</div>
                </div>
                <span style={{ background: '#F0FFF4', color: '#276749', fontSize: '11px', fontWeight: 600, padding: '2px 10px', borderRadius: '20px' }}>{order.status}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#4A5568', marginBottom: '8px' }}>{order.items}</div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#1E5C52' }}>₹{order.amount}</div>
                <button style={{ background: 'none', border: 'none', color: '#1E5C52', fontSize: '12px', fontWeight: 600, cursor: 'pointer', padding: 0, fontFamily: 'inherit' }} onClick={() => showToast('Receipt downloaded')}>View receipt</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
