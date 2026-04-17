import React, { useState } from 'react';
import { Pill, AlertTriangle, Plus, Search, ArrowRight, RefreshCw, Package, CheckCircle } from 'lucide-react';
import { PATIENTS } from '../data/mockData';
import { useApp } from '../context/AppContext';

const INIT_ORDERS = [
  { id: 'PO001', rxId: 'RX002', patient: 'Priya Mehta', patientId: 'P002', token: 'A001', type: 'OPD', drugs: [{ name: 'Paracetamol 500mg', qty: 10, batch: 'B2024015', expiry: '2027-12' }, { name: 'Cetirizine 10mg', qty: 5, batch: 'B2023088', expiry: '2026-11' }], status: 'pending', created: '10:32', doctor: 'Dr. Anil Kapoor', fee: 85 },
  { id: 'PO002', rxId: 'RX003', patient: 'Arjun Patel', patientId: 'P003', ward: 'Ward A Rm101', type: 'IPD', drugs: [{ name: 'Diclofenac 50mg', qty: 28, batch: 'B2024021', expiry: '2027-06' }], status: 'ready', created: '09:15', doctor: 'Dr. Sanjeev Kumar', fee: 0 },
  { id: 'PO003', patient: 'Lakshmi Nair', patientId: 'P006', ward: 'Ward A Rm103', type: 'IPD', drugs: [{ name: 'Salbutamol inhaler', qty: 1, batch: 'B2024011', expiry: '2026-09' }, { name: 'Prednisolone 10mg', qty: 10, batch: 'B2024019', expiry: '2027-01' }], status: 'dispatched', created: '08:45', doctor: 'Dr. Meera Iyer', fee: 0 },
  { id: 'PO004', patient: 'Mohammed Irfan', patientId: 'P005', ward: 'Ward B Rm201', type: 'IPD', drugs: [{ name: 'Cefixime 200mg', qty: 14, batch: 'B2024033', expiry: '2027-03' }, { name: 'ORS sachets', qty: 6, batch: 'B2025001', expiry: '2028-06' }], status: 'preparing', created: '11:05', doctor: 'Dr. Pooja Singh', fee: 0 },
  { id: 'PO005', patient: 'Walk-in — Ravi Joshi', patientId: '', token: 'WI-01', type: 'Walk-in', drugs: [{ name: 'Amoxicillin 500mg', qty: 21, batch: 'B2024040', expiry: '2026-12' }], status: 'pending', created: '11:20', doctor: 'External prescription', fee: 378 },
];

const INIT_INVENTORY = [
  { id: 'MED001', name: 'Amlodipine 5mg', category: 'Antihypertensive', stock: 450, unit: 'Tablets', reorderAt: 100, expiry: '2027-06', batchNo: 'B2024001', cost: 2.5 },
  { id: 'MED002', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 1200, unit: 'Tablets', reorderAt: 300, expiry: '2027-12', batchNo: 'B2024015', cost: 1.0 },
  { id: 'MED003', name: 'Metformin 500mg', category: 'Antidiabetic', stock: 78, unit: 'Tablets', reorderAt: 100, expiry: '2026-08', batchNo: 'B2023044', cost: 3.2 },
  { id: 'MED004', name: 'Losartan 50mg', category: 'Antihypertensive', stock: 320, unit: 'Tablets', reorderAt: 80, expiry: '2027-03', batchNo: 'B2024008', cost: 4.1 },
  { id: 'MED005', name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 12, unit: 'Tablets', reorderAt: 50, expiry: '2026-06', batchNo: 'B2023090', cost: 18.0 },
  { id: 'MED006', name: 'Insulin Glargine', category: 'Antidiabetic', stock: 24, unit: 'Vials', reorderAt: 10, expiry: '2026-07', batchNo: 'B2023099', cost: 450.0 },
  { id: 'MED007', name: 'Omeprazole 20mg', category: 'PPI', stock: 600, unit: 'Capsules', reorderAt: 150, expiry: '2028-01', batchNo: 'B2025002', cost: 2.8 },
  { id: 'MED008', name: 'Cefixime 200mg', category: 'Antibiotic', stock: 145, unit: 'Tablets', reorderAt: 60, expiry: '2027-03', batchNo: 'B2024033', cost: 12.0 },
  { id: 'MED009', name: 'Salbutamol inhaler', category: 'Bronchodilator', stock: 18, unit: 'Inhalers', reorderAt: 10, expiry: '2026-09', batchNo: 'B2024011', cost: 85.0 },
];

export default function Pharmacy() {
  const { inventory, setInventory, showToast, currentRole } = useApp();
  const canFulfill = currentRole === 'admin' || currentRole === 'pharmacist';
  const [activeTab, setActiveTab] = useState('orders');
  const [search, setSearch] = useState('');
  const [orders, setOrders] = useState(INIT_ORDERS);
  const [showAddStock, setShowAddStock] = useState(false);
  const [showSubstitution, setShowSubstitution] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState<any>(null);
  const [newStock, setNewStock] = useState({ name: '', category: '', stock: '', unit: 'Tablets', reorderAt: '', expiry: '', batchNo: '', cost: '' });
  const inv = inventory.length > 2 ? inventory : INIT_INVENTORY;

  const lowStock = inv.filter(m => m.stock <= m.reorderAt);
  const nearExpiry = inv.filter(m => {
    const exp = new Date(m.expiry + '-01');
    return (exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30) <= 3;
  });

  const handleStatus = (id: string, status: string) => {
    setOrders(o => o.map(x => x.id === id ? { ...x, status } : x));
    const msgs: any = {
      preparing: 'Preparing order. Drugs being picked from inventory.',
      ready: 'Order ready. Patient token shown on pharmacy display. Patient notified for pickup.',
      dispatched: 'Medication dispatched to ward. Nurse notified to confirm receipt.',
      fulfilled: 'Order fulfilled. Inventory decremented. Billing updated automatically.',
    };
    showToast(msgs[status] || 'Status updated.');
  };

  const statusBadge = (s: string) => {
    const map: any = { pending: 'warning', preparing: 'info', ready: 'success', dispatched: 'info', fulfilled: 'success' };
    return <span className={`status-badge ${map[s] || 'neutral'}`}>{s}</span>;
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Pharmacy</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {canFulfill ? 'Order fulfillment, dispensing, and real-time inventory management' : 'Pharmacy orders — read-only view'}
          </p>
        </div>
        <div className="flex gap-sm">
          {canFulfill && <button className="btn btn-secondary" onClick={() => showToast('Stock-take mode opened — scan or count all items')}><RefreshCw size={16} /> Stock-take</button>}
          {canFulfill && <button className="btn btn-primary" onClick={() => setShowAddStock(true)}><Plus size={16} /> Add stock</button>}
          {!canFulfill && <span className="status-badge info">View only</span>}
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '20px' }}>
        {[
          { label: 'New orders', value: orders.filter(o => o.status === 'pending').length, color: 'warning' },
          { label: 'Preparing', value: orders.filter(o => o.status === 'preparing').length, color: 'info' },
          { label: 'Low stock alerts', value: lowStock.length, color: 'danger' },
          { label: 'Near-expiry (3 mo)', value: nearExpiry.length, color: 'warning' },
        ].map((m, i) => (
          <div key={i} className="metric-card" style={{ borderLeftColor: `var(--status-${m.color}-dot)`, cursor: 'pointer' }} onClick={() => setActiveTab(i < 2 ? 'orders' : 'inventory')}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value" style={{ color: m.value > 0 ? `var(--status-${m.color}-text)` : 'var(--color-text-primary)' }}>{m.value}</div>
          </div>
        ))}
      </div>

      {lowStock.length > 0 && (
        <div className="alert alert-warning">
          <AlertTriangle size={16} />
          <div><strong>{lowStock.length} item{lowStock.length > 1 ? 's' : ''} below reorder threshold:</strong> {lowStock.map(m => `${m.name} (${m.stock} left)`).join(' · ')} — Reorder alerts sent to Hospital Admin.</div>
        </div>
      )}

      {nearExpiry.length > 0 && (
        <div className="alert alert-warning">
          <AlertTriangle size={16} />
          <div><strong>{nearExpiry.length} item{nearExpiry.length > 1 ? 's' : ''} expiring within 3 months:</strong> {nearExpiry.map(m => m.name).join(', ')}</div>
        </div>
      )}

      <div className="tabs">
        {['orders', 'inventory', 'dispensing-log', 'returns'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
            {t === 'orders' && orders.filter(o => o.status === 'pending' || o.status === 'preparing').length > 0 &&
              <span style={{ marginLeft: '6px', background: 'var(--status-warning-dot)', color: 'white', borderRadius: '10px', padding: '1px 7px', fontSize: '11px' }}>{orders.filter(o => o.status === 'pending' || o.status === 'preparing').length}</span>}
          </button>
        ))}
      </div>

      {activeTab === 'orders' && (
        <div className="grid grid-2">
          {orders.map(order => (
            <div key={order.id} className="card" style={{ borderLeft: `3px solid ${order.type === 'IPD' ? 'var(--color-sage)' : order.type === 'Walk-in' ? 'var(--status-info-dot)' : 'var(--color-primary)'}` }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '10px' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>{order.patient}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                    {order.type === 'OPD' ? `Token: ${order.token}` : order.type === 'Walk-in' ? `Walk-in · ${order.token}` : order.ward} · {order.created} · {order.doctor}
                  </div>
                </div>
                <div className="flex gap-sm items-center">
                  <span className={`status-badge ${order.type === 'OPD' ? 'info' : order.type === 'Walk-in' ? 'neutral' : 'neutral'}`}>{order.type}</span>
                  {statusBadge(order.status)}
                </div>
              </div>

              <div style={{ marginBottom: '12px' }}>
                {order.drugs.map((d: any, i: number) => {
                  const invItem = inv.find(m => m.name.toLowerCase().includes(d.name.toLowerCase().split(' ')[0]));
                  const isLow = invItem && invItem.stock < d.qty * 5;
                  return (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '5px 10px', background: isLow ? 'var(--status-warning-bg)' : 'var(--color-bg-page)', borderRadius: '6px', marginBottom: '4px', fontSize: '13px' }}>
                      <Pill size={12} style={{ color: isLow ? 'var(--status-warning-text)' : 'var(--color-primary)', flexShrink: 0 }} />
                      <span style={{ flex: 1 }}>{d.name}</span>
                      <span style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>×{d.qty} · {d.batch}</span>
                      {isLow && <span style={{ fontSize: '11px', color: 'var(--status-warning-text)' }}>Low stock</span>}
                    </div>
                  );
                })}
              </div>

              {order.fee > 0 && (
                <div style={{ fontSize: '13px', marginBottom: '10px' }}>
                  <span style={{ color: 'var(--color-text-secondary)' }}>Fee: </span><strong>₹{order.fee}</strong>
                  {order.status === 'fulfilled' && <span className="status-badge success" style={{ marginLeft: '8px' }}>Paid</span>}
                </div>
              )}

              <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
                {order.status === 'pending' && (
                  <>
                    <button className="btn btn-primary btn-sm" onClick={() => handleStatus(order.id, 'preparing')}><ArrowRight size={13} /> Start preparing</button>
                    <button className="btn btn-ghost btn-sm" onClick={() => { setSelectedOrder(order); setShowSubstitution(true); }}>Request substitution</button>
                  </>
                )}
                {order.status === 'preparing' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatus(order.id, order.type === 'IPD' ? 'dispatched' : 'ready')}>
                    <CheckCircle size={13} /> {order.type === 'IPD' ? 'Dispatch to ward' : 'Mark ready for pickup'}
                  </button>
                )}
                {order.status === 'ready' && (
                  <button className="btn btn-primary btn-sm" onClick={() => handleStatus(order.id, 'fulfilled')}>Mark collected & paid</button>
                )}
                {order.status === 'dispatched' && (
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', padding: '4px 0' }}>Awaiting ward nurse confirmation <RefreshCw size={11} style={{ display: 'inline', marginLeft: '4px' }} /></div>
                )}
                {order.status === 'fulfilled' && (
                  <span className="status-badge success"><CheckCircle size={11} /> Fulfilled · Inventory updated</span>
                )}
              </div>
            </div>
          ))}
          {orders.length === 0 && <div className="card" style={{ gridColumn: '1/-1' }}><div className="empty-state"><Package /><p>No pending orders</p></div></div>}
        </div>
      )}

      {activeTab === 'inventory' && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <div className="search-bar">
              <Search size={16} />
              <input placeholder="Search drug name or category..." value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-sm">
              <span style={{ fontSize: '13px', color: 'var(--color-text-secondary)', alignSelf: 'center' }}>{inv.length} items</span>
              <button className="btn btn-primary btn-sm" onClick={() => setShowAddStock(true)}><Plus size={14} /> Add stock</button>
            </div>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Drug</th><th>Category</th><th>Stock</th><th>Reorder at</th><th>Expiry</th><th>Batch</th><th>Cost/unit</th><th>Alert</th></tr></thead>
                <tbody>
                  {inv.filter(m => !search || m.name.toLowerCase().includes(search.toLowerCase()) || m.category.toLowerCase().includes(search.toLowerCase())).map(m => {
                    const isLow = m.stock <= m.reorderAt;
                    const exp = new Date(m.expiry + '-01');
                    const monthsLeft = (exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30);
                    const isNearExpiry = monthsLeft <= 3;
                    const pct = Math.min(100, Math.round(m.stock / (m.reorderAt * 3) * 100));
                    return (
                      <tr key={m.id}>
                        <td><div style={{ fontWeight: 500 }}>{m.name}</div></td>
                        <td style={{ color: 'var(--color-text-secondary)' }}>{m.category}</td>
                        <td>
                          <div style={{ fontWeight: 600, color: isLow ? 'var(--status-danger-text)' : 'var(--color-text-primary)' }}>{m.stock} {m.unit}</div>
                          <div style={{ width: '60px', height: '4px', background: 'var(--color-border)', borderRadius: '2px', marginTop: '3px' }}>
                            <div style={{ height: '100%', width: `${pct}%`, background: isLow ? 'var(--status-danger-dot)' : 'var(--color-primary)', borderRadius: '2px' }} />
                          </div>
                        </td>
                        <td style={{ color: 'var(--color-text-secondary)' }}>{m.reorderAt}</td>
                        <td style={{ color: isNearExpiry ? 'var(--status-warning-text)' : 'var(--color-text-secondary)', fontWeight: isNearExpiry ? 500 : 400 }}>{m.expiry}</td>
                        <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{m.batchNo}</td>
                        <td style={{ color: 'var(--color-text-secondary)' }}>₹{m.cost}</td>
                        <td>
                          {isLow ? <span className="status-badge danger">Low stock</span>
                            : isNearExpiry ? <span className="status-badge warning">Expiring soon</span>
                            : <span className="status-badge success">OK</span>}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'dispensing-log' && (
        <div className="card">
          <div className="card-header"><span className="card-title">Today's dispensing log</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Time</th><th>Drug</th><th>Patient</th><th>Qty</th><th>Batch</th><th>Type</th><th>Dispensed by</th></tr></thead>
              <tbody>
                {[
                  { time: '11:05', drug: 'Cefixime 200mg', patient: 'Mohammed Irfan', qty: 14, batch: 'B2024033', type: 'IPD', by: 'Sachin Nair' },
                  { time: '10:48', drug: 'Paracetamol 500mg', patient: 'Priya Mehta', qty: 10, batch: 'B2024015', type: 'OPD', by: 'Sachin Nair' },
                  { time: '10:48', drug: 'Cetirizine 10mg', patient: 'Priya Mehta', qty: 5, batch: 'B2023088', type: 'OPD', by: 'Sachin Nair' },
                  { time: '09:30', drug: 'Diclofenac 50mg', patient: 'Arjun Patel', qty: 28, batch: 'B2024021', type: 'IPD', by: 'Sachin Nair' },
                  { time: '08:45', drug: 'Salbutamol inhaler', patient: 'Lakshmi Nair', qty: 1, batch: 'B2024011', type: 'IPD', by: 'Sachin Nair' },
                  { time: '08:45', drug: 'Prednisolone 10mg', patient: 'Lakshmi Nair', qty: 10, batch: 'B2024019', type: 'IPD', by: 'Sachin Nair' },
                ].map((l, i) => (
                  <tr key={i}>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{l.time}</td>
                    <td style={{ fontWeight: 500 }}>{l.drug}</td>
                    <td>{l.patient}</td>
                    <td>{l.qty}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{l.batch}</td>
                    <td><span className={`status-badge ${l.type === 'OPD' ? 'info' : 'neutral'}`}>{l.type}</span></td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{l.by}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'returns' && (
        <div>
          <div className="info-strip">IPD medication returns — unused medications returned from wards are logged back into inventory.</div>
          <div className="card">
            <div className="card-header">
              <span className="card-title">Return log</span>
              <button className="btn btn-primary btn-sm" onClick={() => showToast('Return logged. Inventory updated.')}>Log return</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Date</th><th>Drug</th><th>Patient / Ward</th><th>Qty returned</th><th>Reason</th><th>Batch</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { date: 'Apr 13', drug: 'Amoxicillin 500mg', patient: 'Rahul Sharma (Rm 402)', qty: 6, reason: 'Discharge — course incomplete', batch: 'B2024040', status: 'returned to stock' },
                    { date: 'Apr 12', drug: 'Ranitidine 150mg', patient: 'General Ward A', qty: 14, reason: 'Treatment changed', batch: 'B2023077', status: 'quarantined (near expiry)' },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{r.date}</td>
                      <td style={{ fontWeight: 500 }}>{r.drug}</td>
                      <td>{r.patient}</td>
                      <td>{r.qty}</td>
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{r.reason}</td>
                      <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{r.batch}</td>
                      <td><span className={`status-badge ${r.status.includes('stock') ? 'success' : 'warning'}`}>{r.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ── ADD STOCK MODAL ── */}
      {showAddStock && (
        <div className="modal-overlay">
          <div className="modal modal-wide">
            <div className="modal-header">
              <span className="modal-title">Add stock to inventory</span>
              <button className="modal-close" onClick={() => setShowAddStock(false)}>✕</button>
            </div>
            <div className="two-col">
              <div className="form-group"><label className="form-label">Drug name (generic) *</label><input className="form-input" placeholder="Generic name + strength e.g. Amoxicillin 500mg" value={newStock.name} onChange={e => setNewStock({ ...newStock, name: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Category</label><select className="form-select" value={newStock.category} onChange={e => setNewStock({ ...newStock, category: e.target.value })}>
                <option value="">Select category</option>
                {['Antibiotic', 'Analgesic', 'Antihypertensive', 'Antidiabetic', 'PPI', 'Bronchodilator', 'Anticoagulant', 'Antifungal', 'Steroid', 'Vitamin / Supplement', 'Other'].map(c => <option key={c}>{c}</option>)}
              </select></div>
              <div className="form-group"><label className="form-label">Quantity received *</label><input type="number" className="form-input" placeholder="Number of units" value={newStock.stock} onChange={e => setNewStock({ ...newStock, stock: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Unit</label><select className="form-select" value={newStock.unit} onChange={e => setNewStock({ ...newStock, unit: e.target.value })}>
                {['Tablets', 'Capsules', 'Vials', 'Bottles', 'Sachets', 'Inhalers', 'Ampoules'].map(u => <option key={u}>{u}</option>)}
              </select></div>
              <div className="form-group"><label className="form-label">Batch number</label><input className="form-input" placeholder="Manufacturer batch ID" value={newStock.batchNo} onChange={e => setNewStock({ ...newStock, batchNo: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Expiry date (YYYY-MM)</label><input className="form-input" placeholder="2027-06" value={newStock.expiry} onChange={e => setNewStock({ ...newStock, expiry: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Reorder threshold</label><input type="number" className="form-input" placeholder="Minimum stock before alert" value={newStock.reorderAt} onChange={e => setNewStock({ ...newStock, reorderAt: e.target.value })} /></div>
              <div className="form-group"><label className="form-label">Cost per unit (₹)</label><input type="number" step="0.01" className="form-input" placeholder="0.00" value={newStock.cost} onChange={e => setNewStock({ ...newStock, cost: e.target.value })} /></div>
            </div>
            {newStock.expiry && (() => {
              const exp = new Date(newStock.expiry + '-01');
              const months = (exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30);
              return months <= 3 ? <div className="alert alert-warning"><AlertTriangle size={14} /> This drug expires within 3 months. Dispensing will show a warning. Are you sure you want to add it?</div> : null;
            })()}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddStock(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                if (newStock.name && newStock.stock) {
                  setInventory(inv => [...inv, { id: `MED${inv.length + 10}`, name: newStock.name, category: newStock.category, stock: parseInt(newStock.stock), unit: newStock.unit, reorderAt: parseInt(newStock.reorderAt) || 50, expiry: newStock.expiry, batchNo: newStock.batchNo, cost: parseFloat(newStock.cost) || 0 }]);
                  setShowAddStock(false);
                  showToast('Stock added to inventory.');
                  setNewStock({ name: '', category: '', stock: '', unit: 'Tablets', reorderAt: '', expiry: '', batchNo: '', cost: '' });
                } else showToast('Please fill in required fields.');
              }}>Add to inventory</button>
            </div>
          </div>
        </div>
      )}

      {/* ── SUBSTITUTION MODAL ── */}
      {showSubstitution && selectedOrder && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Request drug substitution</span>
              <button className="modal-close" onClick={() => setShowSubstitution(false)}>✕</button>
            </div>
            <div className="info-strip">Original order for: <strong>{selectedOrder.patient}</strong></div>
            <div className="form-group"><label className="form-label">Drug out of stock</label>
              <select className="form-select">{selectedOrder.drugs.map((d: any, i: number) => <option key={i}>{d.name}</option>)}</select>
            </div>
            <div className="form-group"><label className="form-label">Proposed alternative drug</label><input className="form-input" placeholder="Generic alternative name + dose" /></div>
            <div className="form-group"><label className="form-label">Reason for substitution</label><select className="form-select"><option>Out of stock</option><option>Expired batch</option><option>Patient allergy to original</option><option>Cost reduction</option></select></div>
            <div className="form-group"><label className="form-label">Notes for doctor</label><textarea className="form-textarea" rows={2} placeholder="Additional context for the prescribing doctor..." /></div>
            <div className="info-strip">Doctor will receive an alert on their screen requiring approval or rejection before dispensing proceeds.</div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowSubstitution(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Substitution request sent to doctor. Awaiting approval.'); setShowSubstitution(false); }}>Send to doctor for approval</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
