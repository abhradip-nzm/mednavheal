import React, { useState } from 'react';
import { CreditCard, Plus, Download, Search } from 'lucide-react';
import { PATIENTS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const TRANSACTIONS = [
  { id: 'TX001', patient: 'Priya Mehta', type: 'OPD consultation', amount: 500, mode: 'UPI', time: '10:30', date: '2026-04-14', status: 'paid' },
  { id: 'TX002', patient: 'Rahul Sharma', type: 'IPD advance', amount: 15000, mode: 'Card', time: '09:15', date: '2026-04-09', status: 'paid' },
  { id: 'TX003', patient: 'Arjun Patel', type: 'Lab fee — CBC, Lipid', amount: 1200, mode: 'Cash', time: '11:00', date: '2026-04-14', status: 'paid' },
  { id: 'TX004', patient: 'Mohammed Irfan', type: 'Pharmacy — Cefixime, ORS', amount: 680, mode: 'UPI', time: '11:10', date: '2026-04-14', status: 'paid' },
  { id: 'TX005', patient: 'Sunita Rao', type: 'IPD advance', amount: 30000, mode: 'Card', time: '14:30', date: '2026-04-11', status: 'paid' },
];

const IPD_BILLS = [
  { patient: 'Rahul Sharma', bed: 'Semi-Private C Rm402', admitted: '2026-04-09', days: 5, roomCharge: 25000, nursing: 5000, procedures: 12800, total: 42800, advance: 15000, balance: 27800, insurance: true },
  { patient: 'Arjun Patel', bed: 'General Ward A Rm101', admitted: '2026-04-10', days: 4, roomCharge: 20000, nursing: 4000, procedures: 71200, total: 95200, advance: 20000, balance: 75200, insurance: true },
  { patient: 'Sunita Rao', bed: 'ICU Rm301', admitted: '2026-04-11', days: 3, roomCharge: 45000, nursing: 15000, procedures: 18600, total: 78600, advance: 30000, balance: 48600, insurance: false },
];

export default function Billing() {
  const { showToast, currentRole } = useApp();
  const canManage = currentRole === 'admin' || currentRole === 'front-desk';
  const [activeTab, setActiveTab] = useState('transactions');
  const [search, setSearch] = useState('');
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedBill, setSelectedBill] = useState<any>(null);

  const todayRevenue = TRANSACTIONS.filter(t => t.date === '2026-04-14').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Billing & Finance</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>OPD, IPD, and international patient billing management</p>
        </div>
        <div className="flex gap-sm">
          {canManage && <button className="btn btn-secondary" onClick={() => showToast('Report downloaded as PDF')}><Download size={16} /> Export report</button>}
          {canManage && <button className="btn btn-primary" onClick={() => showToast('New bill created')}><Plus size={16} /> New bill</button>}
          {!canManage && <span className="status-badge info">View only — billing</span>}
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: "Today's revenue", value: `₹${todayRevenue.toLocaleString()}` },
          { label: 'OPD consultations', value: '₹8,500', sub: '17 patients' },
          { label: 'IPD running bills', value: `₹${IPD_BILLS.reduce((s, b) => s + b.total, 0).toLocaleString()}` },
          { label: 'Pending collections', value: `₹${IPD_BILLS.reduce((s, b) => s + b.balance, 0).toLocaleString()}` },
        ].map((m, i) => (
          <div key={i} className="metric-card">
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
            {m.sub && <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{m.sub}</div>}
          </div>
        ))}
      </div>

      <div className="tabs">
        {['transactions', 'ipd-bills', 'international', 'receipts'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'transactions' && (
        <div className="card">
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <div className="search-bar">
              <Search size={16} />
              <input placeholder="Search transactions..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Tx ID</th><th>Patient</th><th>Description</th><th>Amount</th><th>Mode</th><th>Time</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {TRANSACTIONS.filter(t => !search || t.patient.toLowerCase().includes(search.toLowerCase())).map(tx => (
                  <tr key={tx.id}>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{tx.id}</td>
                    <td style={{ fontWeight: 500 }}>{tx.patient}</td>
                    <td>{tx.type}</td>
                    <td style={{ fontWeight: 600 }}>₹{tx.amount.toLocaleString()}</td>
                    <td><span className="status-badge neutral">{tx.mode}</span></td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{tx.time} · {tx.date}</td>
                    <td><span className="status-badge success">{tx.status}</span></td>
                    <td><button className="btn btn-ghost btn-sm" onClick={() => showToast('Receipt sent to patient')}>Send receipt</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'ipd-bills' && (
        <div>
          {IPD_BILLS.map((bill, i) => (
            <div key={i} className="card" style={{ marginBottom: '16px' }}>
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600 }}>{bill.patient}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{bill.bed} · Admitted {bill.admitted} · {bill.days} days</div>
                </div>
                <div className="flex gap-sm items-center">
                  {bill.insurance && <span className="status-badge info">Insurance</span>}
                  <button className="btn btn-primary btn-sm" onClick={() => { setSelectedBill(bill); setShowReceiptModal(true); }}>Generate final bill</button>
                </div>
              </div>
              <div className="grid grid-4" style={{ marginBottom: '12px' }}>
                {[
                  { label: 'Room charges', value: `₹${bill.roomCharge.toLocaleString()}` },
                  { label: 'Nursing charges', value: `₹${bill.nursing.toLocaleString()}` },
                  { label: 'Procedures', value: `₹${bill.procedures.toLocaleString()}` },
                  { label: 'Total', value: `₹${bill.total.toLocaleString()}` },
                ].map((item, j) => (
                  <div key={j} style={{ background: 'var(--color-bg-page)', padding: '10px 12px', borderRadius: '8px' }}>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{item.label}</div>
                    <div style={{ fontSize: '15px', fontWeight: 600, color: j === 3 ? 'var(--color-primary)' : 'var(--color-text-primary)' }}>{item.value}</div>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-between" style={{ fontSize: '13px' }}>
                <div>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Advance paid: </span><strong>₹{bill.advance.toLocaleString()}</strong>
                  &nbsp;&nbsp;
                  <span style={{ color: 'var(--color-text-secondary)' }}>Balance due: </span>
                  <strong style={{ color: 'var(--status-danger-text)' }}>₹{bill.balance.toLocaleString()}</strong>
                </div>
                <div className="flex gap-sm">
                  <button className="btn btn-secondary btn-sm" onClick={() => showToast('Partial payment recorded')}>Record payment</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast('Insurance claim initiated')}>Send to insurance</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'international' && (
        <div>
          <div className="info-strip">International billing supports multi-currency invoicing with live exchange rates. Invoices are formatted for international insurance reimbursement.</div>
          <div className="card">
            <div className="card-header">
              <span className="card-title">International patient invoices</span>
              <button className="btn btn-primary btn-sm" onClick={() => showToast('Multi-currency invoice created')}>Create invoice</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Patient</th><th>Country</th><th>Amount (local)</th><th>INR equivalent</th><th>Payment mode</th><th>Status</th></tr></thead>
                <tbody>
                  <tr>
                    <td style={{ fontWeight: 500 }}>Sarah Johnson</td>
                    <td>USA 🇺🇸</td>
                    <td style={{ fontWeight: 600 }}>USD 580</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>₹48,300</td>
                    <td><span className="status-badge neutral">International wire</span></td>
                    <td><span className="status-badge success">Paid</span></td>
                  </tr>
                  <tr>
                    <td style={{ fontWeight: 500 }}>Ahmed Al-Rashid</td>
                    <td>UAE 🇦🇪</td>
                    <td style={{ fontWeight: 600 }}>AED 4,200</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>₹96,000</td>
                    <td><span className="status-badge neutral">Portal payment</span></td>
                    <td><span className="status-badge warning">Pending</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'receipts' && (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Receipt no.</th><th>Patient</th><th>Amount</th><th>Date</th><th>Actions</th></tr></thead>
              <tbody>
                {TRANSACTIONS.map((tx, i) => (
                  <tr key={i}>
                    <td style={{ fontFamily: 'monospace', color: 'var(--color-text-secondary)' }}>RCP-{2400 + i}</td>
                    <td style={{ fontWeight: 500 }}>{tx.patient}</td>
                    <td style={{ fontWeight: 600 }}>₹{tx.amount.toLocaleString()}</td>
                    <td>{tx.date}</td>
                    <td>
                      <div className="flex gap-sm">
                        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Receipt PDF downloaded')}><Download size={14} /> Download</button>
                        <button className="btn btn-ghost btn-sm" onClick={() => showToast('Receipt sent to patient via SMS/email')}>Send</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showReceiptModal && selectedBill && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Final bill — {selectedBill.patient}</span>
              <button className="modal-close" onClick={() => setShowReceiptModal(false)}>✕</button>
            </div>
            <div style={{ background: 'var(--color-bg-page)', borderRadius: '8px', padding: '16px', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Room charges ({selectedBill.days} days)</span><strong>₹{selectedBill.roomCharge.toLocaleString()}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Nursing charges</span><strong>₹{selectedBill.nursing.toLocaleString()}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Procedures & services</span><strong>₹{selectedBill.procedures.toLocaleString()}</strong></div>
              <div className="divider" />
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><strong>Total</strong><strong>₹{selectedBill.total.toLocaleString()}</strong></div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}><span>Advance paid</span><span>— ₹{selectedBill.advance.toLocaleString()}</span></div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong style={{ color: 'var(--status-danger-text)' }}>Balance due</strong><strong style={{ color: 'var(--status-danger-text)' }}>₹{selectedBill.balance.toLocaleString()}</strong></div>
            </div>
            <div className="form-group">
              <label className="form-label">Payment mode</label>
              <select className="form-select"><option>Cash</option><option>Card</option><option>UPI</option><option>Insurance settlement</option></select>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowReceiptModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Bill settled. Gate pass issued. Discharge summary sent to patient.'); setShowReceiptModal(false); }}>Collect & issue gate pass</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
