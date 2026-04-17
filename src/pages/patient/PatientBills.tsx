import React, { useState } from 'react';
import { CreditCard, CheckCircle, Clock, Download, Smartphone, Building2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const OUTSTANDING = [
  {
    id: 'INV-2026-041',
    desc: 'MRI Brain + EEG — Neurology Dept.',
    date: 'Apr 13, 2026',
    amount: 3500,
    status: 'pending',
    breakdown: [
      { item: 'MRI Brain (1.5T)', amount: 2800 },
      { item: 'EEG (Electroencephalogram)', amount: 500 },
      { item: 'Radiologist report fee', amount: 200 },
    ],
  },
];

const PAID_HISTORY = [
  { id: 'RCP-2400', desc: 'OPD Consultation — Dr. Anil Kapoor', date: 'Apr 14, 2026', amount: 500, mode: 'UPI' },
  { id: 'RCP-2389', desc: 'CBC Lab test', date: 'Apr 14, 2026', amount: 350, mode: 'Cash' },
  { id: 'RCP-2341', desc: 'OPD Consultation — Dr. Pradeep Menon', date: 'Mar 28, 2026', amount: 1500, mode: 'Card' },
  { id: 'RCP-2290', desc: 'OPD Consultation — Dr. Anil Kapoor', date: 'Mar 10, 2026', amount: 500, mode: 'UPI' },
];

const PAYMENT_MODES = [
  { id: 'upi', label: 'UPI', icon: Smartphone, sub: 'Google Pay / PhonePe / Paytm' },
  { id: 'card', label: 'Card', icon: CreditCard, sub: 'Credit or Debit card' },
  { id: 'netbanking', label: 'Net Banking', icon: Building2, sub: 'All major banks' },
];

export default function PatientBills() {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'outstanding' | 'history'>('outstanding');
  const [payingInvoice, setPayingInvoice] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState('upi');
  const [paid, setPaid] = useState<string[]>([]);

  const handlePay = () => {
    if (payingInvoice) {
      setPaid(p => [...p, payingInvoice]);
      setPayingInvoice(null);
      showToast('Payment successful! Receipt sent to registered mobile.');
    }
  };

  const outstanding = OUTSTANDING.filter(inv => !paid.includes(inv.id));

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', background: '#F7FAFC', borderRadius: '10px', padding: '4px' }}>
        {(['outstanding', 'history'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: activeTab === t ? 'white' : 'transparent', color: activeTab === t ? '#1E5C52' : '#718096', fontWeight: activeTab === t ? 700 : 400, fontSize: '12px', cursor: 'pointer', boxShadow: activeTab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontFamily: 'inherit' }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'outstanding' && outstanding.length > 0 && (
              <span style={{ marginLeft: '6px', background: '#E53E3E', color: 'white', borderRadius: '10px', padding: '0 5px', fontSize: '10px' }}>{outstanding.length}</span>
            )}
          </button>
        ))}
      </div>

      {activeTab === 'outstanding' && (
        <div>
          {outstanding.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 20px' }}>
              <CheckCircle size={40} color="#38A169" style={{ margin: '0 auto 12px', display: 'block' }} />
              <div style={{ fontSize: '15px', fontWeight: 600, color: '#2D3748', marginBottom: '4px' }}>All bills paid!</div>
              <div style={{ fontSize: '13px', color: '#718096' }}>No outstanding payments.</div>
            </div>
          ) : outstanding.map(inv => (
            <div key={inv.id} style={{ background: 'white', border: '1px solid #FC8181', borderRadius: '12px', padding: '16px', marginBottom: '12px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                <div>
                  <div style={{ fontSize: '11px', fontFamily: 'monospace', color: '#718096', marginBottom: '2px' }}>{inv.id}</div>
                  <div style={{ fontSize: '14px', fontWeight: 600, color: '#2D3748' }}>{inv.desc}</div>
                  <div style={{ fontSize: '12px', color: '#718096', marginTop: '2px' }}>{inv.date}</div>
                </div>
                <span style={{ background: '#FFF5F5', color: '#C53030', fontSize: '11px', fontWeight: 600, padding: '3px 10px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Clock size={10} /> Due
                </span>
              </div>

              {/* Breakdown */}
              <div style={{ background: '#F7FAFC', borderRadius: '8px', padding: '10px 12px', marginBottom: '12px' }}>
                {inv.breakdown.map((item, j) => (
                  <div key={j} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', padding: '4px 0', borderBottom: j < inv.breakdown.length - 1 ? '1px solid #EDF2F7' : 'none' }}>
                    <span style={{ color: '#4A5568' }}>{item.item}</span>
                    <span style={{ fontWeight: 600, color: '#2D3748' }}>₹{item.amount.toLocaleString()}</span>
                  </div>
                ))}
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: 700, paddingTop: '8px', marginTop: '4px', borderTop: '2px solid #E2E8F0' }}>
                  <span style={{ color: '#2D3748' }}>Total</span>
                  <span style={{ color: '#1E5C52' }}>₹{inv.amount.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={() => setPayingInvoice(inv.id)}
                style={{ width: '100%', background: '#1E5C52', color: 'white', border: 'none', borderRadius: '8px', padding: '11px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'inherit' }}>
                <CreditCard size={15} /> Pay ₹{inv.amount.toLocaleString()}
              </button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'history' && (
        <div>
          {/* Summary */}
          <div style={{ background: '#E6F4F1', borderRadius: '10px', padding: '12px 14px', marginBottom: '14px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: '11px', color: '#1E5C52', fontWeight: 600, marginBottom: '2px' }}>Total paid (2026)</div>
              <div style={{ fontSize: '20px', fontWeight: 700, color: '#1E5C52' }}>₹{(PAID_HISTORY.reduce((s, p) => s + p.amount, 0) + paid.length * 3500).toLocaleString()}</div>
            </div>
            <div style={{ fontSize: '12px', color: '#2D8073' }}>{PAID_HISTORY.length + paid.length} transactions</div>
          </div>

          {[...paid.map(id => {
            const inv = OUTSTANDING.find(o => o.id === id)!;
            return { id: inv.id, desc: inv.desc, date: inv.date, amount: inv.amount, mode: 'UPI' };
          }), ...PAID_HISTORY].map((tx, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 0', borderBottom: '1px solid #EDF2F7' }}>
              <div style={{ width: '36px', height: '36px', background: '#F0FFF4', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle size={16} color="#38A169" />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#2D3748' }}>{tx.desc}</div>
                <div style={{ fontSize: '11px', color: '#A0AEC0' }}>{tx.date} · {tx.mode}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '14px', fontWeight: 700, color: '#2D3748' }}>₹{tx.amount.toLocaleString()}</div>
                <button style={{ background: 'none', border: 'none', color: '#1E5C52', fontSize: '11px', cursor: 'pointer', padding: 0, fontFamily: 'inherit' }} onClick={() => showToast('Receipt downloaded')}>
                  <Download size={11} style={{ display: 'inline', marginRight: '2px' }} /> Receipt
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Payment Modal */}
      {payingInvoice && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'flex-end', justifyContent: 'center', zIndex: 1000 }}>
          <div style={{ background: 'white', borderRadius: '20px 20px 0 0', padding: '20px', width: '100%', maxWidth: '420px' }}>
            <div style={{ width: '32px', height: '4px', background: '#E2E8F0', borderRadius: '2px', margin: '0 auto 20px' }} />
            <div style={{ fontSize: '16px', fontWeight: 700, color: '#2D3748', marginBottom: '4px' }}>Select payment mode</div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: '#1E5C52', marginBottom: '16px' }}>
              ₹{OUTSTANDING.find(o => o.id === payingInvoice)?.amount.toLocaleString()}
            </div>

            {PAYMENT_MODES.map(mode => (
              <button key={mode.id} onClick={() => setSelectedMode(mode.id)}
                style={{ width: '100%', background: selectedMode === mode.id ? '#E6F4F1' : 'white', border: `1px solid ${selectedMode === mode.id ? '#1E5C52' : '#E2E8F0'}`, borderRadius: '10px', padding: '12px 14px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer', fontFamily: 'inherit' }}>
                <mode.icon size={18} color={selectedMode === mode.id ? '#1E5C52' : '#718096'} />
                <div style={{ textAlign: 'left' }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: selectedMode === mode.id ? '#1E5C52' : '#2D3748' }}>{mode.label}</div>
                  <div style={{ fontSize: '11px', color: '#A0AEC0' }}>{mode.sub}</div>
                </div>
                {selectedMode === mode.id && <CheckCircle size={16} color="#1E5C52" style={{ marginLeft: 'auto' }} />}
              </button>
            ))}

            <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
              <button onClick={() => setPayingInvoice(null)} style={{ flex: 1, background: '#F7FAFC', color: '#4A5568', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '13px', fontSize: '13px', cursor: 'pointer', fontFamily: 'inherit' }}>Cancel</button>
              <button onClick={handlePay} style={{ flex: 2, background: '#1E5C52', color: 'white', border: 'none', borderRadius: '10px', padding: '13px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>Pay now</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
