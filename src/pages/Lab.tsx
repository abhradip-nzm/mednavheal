import React, { useState } from 'react';
import { FlaskConical, AlertTriangle, Home, Plus, Search } from 'lucide-react';
import { PATIENTS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const LAB_RESULTS = [
  { id: 'LR001', orderId: 'LB002', patient: 'Arjun Patel', test: 'Troponin I', result: '2.4 ng/mL', ref: '< 0.04 ng/mL', flag: 'critical', reportedAt: '09:45', doctor: 'Dr. Anil Kapoor' },
  { id: 'LR002', orderId: 'LB002', patient: 'Arjun Patel', test: 'ECG', result: 'ST elevation lead II', ref: 'Normal sinus rhythm', flag: 'abnormal', reportedAt: '09:50', doctor: 'Dr. Anil Kapoor' },
];

const HOME_COLLECTION = [
  { id: 'HC001', patient: 'Mohammed Irfan', address: 'A-12 Sector 15, Noida', tests: ['Widal Test', 'Typhoid IgM'], slot: '11:00 – 12:00', technician: 'Rajan Verma', status: 'in-progress' },
  { id: 'HC002', patient: 'Ananya Roy', address: 'B-45 Rajouri Garden', tests: ['HbA1c', 'Fasting glucose'], slot: '14:00 – 15:00', technician: 'Unassigned', status: 'pending' },
];

const LAB_TESTS_CATALOG = ['CBC', 'Lipid Profile', 'Blood Sugar Fasting', 'Blood Sugar PP', 'HbA1c', 'Serum Creatinine', 'LFT', 'TFT', 'Urine Routine', 'Urine Culture', 'ECG', 'Echo', 'Troponin I', 'CRP', 'ESR', 'Widal Test', 'Typhoid IgM', 'MRI Brain', 'X-Ray Chest', 'USG Abdomen'];

export default function Lab() {
  const { labOrders, setLabOrders, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('orders');
  const [search, setSearch] = useState('');
  const [showNewOrder, setShowNewOrder] = useState(false);
  const [showUploadResult, setShowUploadResult] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newOrder, setNewOrder] = useState({ patient: '', tests: [] as string[], type: 'in-lab', priority: 'normal' });
  const [resultText, setResultText] = useState('');

  const pending = labOrders.filter(o => o.status === 'pending').length;
  const homeCollections = HOME_COLLECTION.length;

  const handleUpdateStatus = (id: string, status: string) => {
    setLabOrders(orders => orders.map(o => o.id === id ? { ...o, status } : o));
    if (status === 'sample-collected') showToast('Sample logged. Processing started.');
    if (status === 'completed') showToast('Results uploaded. Doctor and patient notified.');
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Lab & Diagnostics</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>In-lab and home collection, sample processing, result delivery</p>
        </div>
        <button className="btn btn-primary" onClick={() => setShowNewOrder(true)}><Plus size={16} /> Create lab order</button>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Pending orders', value: pending },
          { label: 'Home collections today', value: homeCollections },
          { label: 'Results pending', value: labOrders.filter(o => o.status === 'sample-collected').length },
          { label: 'Critical results', value: LAB_RESULTS.filter(r => r.flag === 'critical').length },
        ].map((m, i) => (
          <div key={i} className="metric-card">
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
          </div>
        ))}
      </div>

      {LAB_RESULTS.filter(r => r.flag === 'critical').length > 0 && (
        <div className="alert alert-danger">
          <AlertTriangle size={16} />
          <div><strong>Critical results require doctor acknowledgement:</strong> Troponin I critically elevated — Arjun Patel. Doctor alert sent.</div>
        </div>
      )}

      <div className="tabs">
        {['orders', 'home-collection', 'results', 'queue'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'orders' && (
        <div className="card">
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <div className="search-bar">
              <Search size={16} />
              <input placeholder="Search by patient or test..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Order ID</th><th>Patient</th><th>Tests</th><th>Type</th><th>Priority</th><th>Doctor</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {labOrders.filter(o => !search || PATIENTS.find(p => p.id === o.patientId)?.name.toLowerCase().includes(search.toLowerCase())).map(o => {
                  const patient = PATIENTS.find(p => p.id === o.patientId);
                  return (
                    <tr key={o.id}>
                      <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{o.id}</td>
                      <td style={{ fontWeight: 500 }}>{patient?.name}</td>
                      <td>{o.tests.join(', ')}</td>
                      <td><span className={`status-badge ${o.type === 'home-collection' ? 'info' : 'neutral'}`}>{o.type === 'home-collection' ? <><Home size={10} /> Home</> : 'In-lab'}</span></td>
                      <td><span className={`status-badge ${o.priority === 'urgent' ? 'danger' : 'neutral'}`}>{o.priority}</span></td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{o.doctor}</td>
                      <td><span className={`status-badge ${o.status === 'completed' ? 'success' : o.status === 'sample-collected' ? 'warning' : 'info'}`}>{o.status}</span></td>
                      <td>
                        <div className="flex gap-sm">
                          {o.status === 'pending' && <button className="btn btn-secondary btn-sm" onClick={() => handleUpdateStatus(o.id, 'sample-collected')}>Collect sample</button>}
                          {o.status === 'sample-collected' && <button className="btn btn-primary btn-sm" onClick={() => { setSelectedOrder(o); setShowUploadResult(true); }}>Upload result</button>}
                          {o.status === 'completed' && <button className="btn btn-ghost btn-sm" onClick={() => showToast('Result report opened')}>View result</button>}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'home-collection' && (
        <div className="grid grid-2">
          {HOME_COLLECTION.map(hc => (
            <div key={hc.id} className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600 }}>{hc.patient}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{hc.address}</div>
                </div>
                <span className={`status-badge ${hc.status === 'in-progress' ? 'warning' : 'info'}`}>{hc.status}</span>
              </div>
              <div style={{ fontSize: '13px', marginBottom: '12px' }}>
                <div><strong>Tests:</strong> {hc.tests.join(', ')}</div>
                <div><strong>Slot:</strong> {hc.slot}</div>
                <div><strong>Technician:</strong> {hc.technician}</div>
              </div>
              <div className="flex gap-sm">
                {hc.technician === 'Unassigned' && <button className="btn btn-primary btn-sm" onClick={() => showToast('Technician assigned based on location and availability')}>Assign technician</button>}
                <button className="btn btn-ghost btn-sm" onClick={() => showToast('Sample collection logged. ETA sent to patient.')}>Log collection</button>
                <button className="btn btn-ghost btn-sm" onClick={() => showToast('Patient notified of reschedule options')}>Reschedule</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'results' && (
        <div>
          {LAB_RESULTS.map(r => (
            <div key={r.id} className="card" style={{ marginBottom: '12px', borderLeft: `3px solid ${r.flag === 'critical' ? 'var(--status-danger-dot)' : 'var(--status-warning-dot)'}` }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                <div style={{ fontWeight: 600 }}>{r.test} — {r.patient}</div>
                <span className={`status-badge ${r.flag === 'critical' ? 'danger' : 'warning'}`}>{r.flag}</span>
              </div>
              <div className="two-col" style={{ fontSize: '13px' }}>
                <div><span style={{ color: 'var(--color-text-secondary)' }}>Result: </span><strong style={{ color: r.flag === 'critical' ? 'var(--status-danger-text)' : 'var(--color-text-primary)' }}>{r.result}</strong></div>
                <div><span style={{ color: 'var(--color-text-secondary)' }}>Reference: </span>{r.ref}</div>
                <div><span style={{ color: 'var(--color-text-secondary)' }}>Reported: </span>{r.reportedAt}</div>
                <div><span style={{ color: 'var(--color-text-secondary)' }}>Doctor: </span>{r.doctor}</div>
              </div>
              {r.flag === 'critical' && (
                <div className="alert alert-danger" style={{ marginTop: '8px', marginBottom: 0 }}>
                  <AlertTriangle size={14} />
                  Critical value — Doctor must acknowledge this alert
                  <button className="btn btn-danger btn-sm" style={{ marginLeft: 'auto' }} onClick={() => showToast('Critical result acknowledged by doctor')}>Acknowledge</button>
                </div>
              )}
            </div>
          ))}
          {LAB_RESULTS.length === 0 && <div className="card"><div className="empty-state"><FlaskConical /><p>No results uploaded yet</p></div></div>}
        </div>
      )}

      {activeTab === 'queue' && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Lab waiting queue</span>
          </div>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            {['L001 — Rahul Sharma (CBC, Lipid)', 'L002 — Priya Mehta (MRI Brain)', 'L003 — Walk-in (Blood sugar)', 'L004 — Sunita Rao (Urine routine)'].map((t, i) => (
              <div key={i} style={{ padding: '12px 16px', border: '1px solid var(--color-border)', borderRadius: '8px', minWidth: '220px' }}>
                <div className={`queue-token ${i === 0 ? 'current' : ''}`} style={{ width: '36px', height: '36px', fontSize: '12px', marginBottom: '8px' }}>{t.split(' — ')[0]}</div>
                <div style={{ fontSize: '13px', fontWeight: 500 }}>{t.split(' — ')[1].split(' (')[0]}</div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{t.match(/\(([^)]+)\)/)?.[1]}</div>
                {i === 0 && <span className="status-badge success" style={{ marginTop: '6px', display: 'inline-flex' }}>Now collecting</span>}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* New Order Modal */}
      {showNewOrder && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Create lab order</span>
              <button className="modal-close" onClick={() => setShowNewOrder(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Patient *</label>
              <select className="form-select"><option value="">Select patient</option>{PATIENTS.map(p => <option key={p.id}>{p.name}</option>)}</select>
            </div>
            <div className="form-group">
              <label className="form-label">Tests (select multiple)</label>
              <div style={{ border: '1px solid var(--color-border)', borderRadius: '8px', padding: '8px', maxHeight: '180px', overflowY: 'auto' }}>
                {LAB_TESTS_CATALOG.map(test => (
                  <label key={test} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '4px 0', fontSize: '13px', cursor: 'pointer' }}>
                    <input type="checkbox" onChange={e => setNewOrder(o => ({ ...o, tests: e.target.checked ? [...o.tests, test] : o.tests.filter(t => t !== test) }))} />
                    {test}
                  </label>
                ))}
              </div>
            </div>
            <div className="two-col">
              <div className="form-group">
                <label className="form-label">Collection type</label>
                <select className="form-select" value={newOrder.type} onChange={e => setNewOrder({ ...newOrder, type: e.target.value })}>
                  <option value="in-lab">In-lab visit</option>
                  <option value="home-collection">Home collection</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-select" value={newOrder.priority} onChange={e => setNewOrder({ ...newOrder, priority: e.target.value })}>
                  <option value="normal">Normal</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowNewOrder(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                showToast('Lab order created. Patient notified.');
                setShowNewOrder(false);
              }}>Create order</button>
            </div>
          </div>
        </div>
      )}

      {/* Upload Result Modal */}
      {showUploadResult && selectedOrder && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Upload lab results</span>
              <button className="modal-close" onClick={() => setShowUploadResult(false)}>✕</button>
            </div>
            <div className="info-strip">Order: {selectedOrder.tests.join(', ')} — {PATIENTS.find(p => p.id === selectedOrder.patientId)?.name}</div>
            {selectedOrder.tests.map((test: string, i: number) => (
              <div key={i} className="three-col" style={{ marginBottom: '8px' }}>
                <div style={{ gridColumn: '1/2' }}>
                  <label className="form-label">{test} result</label>
                  <input className="form-input" placeholder="Value + unit" />
                </div>
                <div>
                  <label className="form-label">Reference range</label>
                  <input className="form-input" placeholder="Normal range" />
                </div>
                <div>
                  <label className="form-label">Flag</label>
                  <select className="form-select">
                    <option>Normal</option><option>Abnormal</option><option>Critical</option>
                  </select>
                </div>
              </div>
            ))}
            <div className="form-group">
              <label className="form-label">Lab technician remarks</label>
              <textarea className="form-textarea" rows={2} placeholder="Optional remarks..." />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowUploadResult(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                handleUpdateStatus(selectedOrder.id, 'completed');
                setShowUploadResult(false);
              }}>Upload & notify doctor</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
