import React, { useState } from 'react';
import { Utensils, Plus, CheckCircle, AlertTriangle } from 'lucide-react';
import { useApp } from '../context/AppContext';

const MEAL_LOG = [
  { meal: 'Breakfast', time: '08:00', patient: 'Arjun Patel', status: 'delivered', nurse: 'Sister Anjali' },
  { meal: 'Breakfast', time: '08:15', patient: 'Lakshmi Nair', status: 'refused', nurse: 'Sister Anjali', reason: 'Nausea' },
  { meal: 'Breakfast', time: '08:30', patient: 'Mohammed Irfan', status: 'delivered', nurse: 'Sister Rekha' },
  { meal: 'Lunch', time: '13:00', patient: 'Arjun Patel', status: 'pending', nurse: '' },
  { meal: 'Lunch', time: '13:00', patient: 'Lakshmi Nair', status: 'pending', nurse: '' },
];

const DIET_TYPES = ['Regular', 'Diabetic', 'Low-sodium', 'Liquid', 'Soft', 'High-protein', 'Low-fat', 'Renal diet', 'Custom'];

export default function Dietary() {
  const { dietaryPlans, setDietaryPlans, showToast, currentRole } = useApp();
  const canManage = currentRole === 'admin' || currentRole === 'nurse' || currentRole === 'doctor';
  const [activeTab, setActiveTab] = useState('plans');
  const [showNewPlan, setShowNewPlan] = useState(false);
  const [newPlan, setNewPlan] = useState({ patient: '', type: 'Regular', allergies: '', restrictions: '' });

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Dietary & Kitchen</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Doctor dietary orders, kitchen preparation, and meal delivery tracking</p>
        </div>
        {canManage && <button className="btn btn-primary" onClick={() => setShowNewPlan(true)}><Plus size={16} /> New dietary plan</button>}
        {!canManage && <span className="status-badge info">View only</span>}
      </div>

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Active dietary plans', value: dietaryPlans.length },
          { label: 'Meals delivered today', value: MEAL_LOG.filter(m => m.status === 'delivered').length },
          { label: 'Meals pending', value: MEAL_LOG.filter(m => m.status === 'pending').length },
          { label: 'Meal refusals', value: MEAL_LOG.filter(m => m.status === 'refused').length },
        ].map((m, i) => (
          <div key={i} className="metric-card">
            <div className="metric-label">{m.label}</div>
            <div className="metric-value">{m.value}</div>
          </div>
        ))}
      </div>

      {MEAL_LOG.filter(m => m.status === 'refused').length > 0 && (
        <div className="alert alert-warning">
          <AlertTriangle size={16} />
          <div><strong>Meal refusal logged:</strong> Lakshmi Nair refused breakfast (Nausea). Doctor notified — may indicate clinical change.</div>
        </div>
      )}

      <div className="tabs">
        {['plans', 'kitchen-view', 'meal-log'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'plans' && (
        <div className="grid grid-2">
          {dietaryPlans.map(plan => (
            <div key={plan.id} className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600 }}>{plan.patient}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{plan.ward}</div>
                </div>
                <span className="status-badge success">{plan.status}</span>
              </div>
              <div style={{ marginBottom: '12px' }}>
                <div style={{ fontSize: '13px', marginBottom: '4px' }}>
                  <span style={{ background: 'var(--color-mint)', color: 'var(--color-mint-dark)', padding: '2px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 500 }}>{plan.type}</span>
                </div>
                <div style={{ fontSize: '13px', marginTop: '8px' }}>
                  {plan.allergies !== 'None' && <div style={{ color: 'var(--status-danger-text)' }}><strong>Allergy:</strong> {plan.allergies}</div>}
                  {plan.restrictions && <div style={{ color: 'var(--color-text-secondary)' }}><strong>Restrictions:</strong> {plan.restrictions}</div>}
                  <div style={{ color: 'var(--color-text-secondary)' }}><strong>Prescribed by:</strong> {plan.doctor}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '8px', fontSize: '12px', marginBottom: '12px', flexWrap: 'wrap' }}>
                {Object.entries(plan.meals).map(([meal, time]) => (
                  <span key={meal} style={{ background: 'var(--color-bg-page)', padding: '3px 10px', borderRadius: '12px', color: 'var(--color-text-secondary)' }}>
                    {meal.charAt(0).toUpperCase() + meal.slice(1)} {time as string}
                  </span>
                ))}
              </div>
              <div className="flex gap-sm">
                <button className="btn btn-secondary btn-sm" onClick={() => showToast('Dietary plan updated. Kitchen notified for next meal.')}>Update plan</button>
                <button className="btn btn-ghost btn-sm" onClick={() => showToast('Special request sent to kitchen')}>Special request</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'kitchen-view' && (
        <div>
          <div className="info-strip">Kitchen view — showing all active meal plans for today's meal preparation schedule</div>
          {['Breakfast (08:00)', 'Lunch (13:00)', 'Evening snack (16:00)', 'Dinner (19:00)'].map((meal, mi) => (
            <div key={mi} className="card" style={{ marginBottom: '16px' }}>
              <div className="card-header">
                <span className="card-title">{meal}</span>
                <span className={`status-badge ${mi < 2 ? 'success' : mi === 2 ? 'warning' : 'info'}`}>{mi < 2 ? 'Served' : mi === 2 ? 'Preparing' : 'Upcoming'}</span>
              </div>
              <div className="table-wrap">
                <table>
                  <thead><tr><th>Patient</th><th>Ward</th><th>Diet type</th><th>Allergies</th><th>Special notes</th></tr></thead>
                  <tbody>
                    {dietaryPlans.map(p => (
                      <tr key={p.id}>
                        <td style={{ fontWeight: 500 }}>{p.patient}</td>
                        <td style={{ color: 'var(--color-text-secondary)' }}>{p.ward.split(',')[0]}</td>
                        <td><span style={{ background: 'var(--color-mint)', color: 'var(--color-mint-dark)', padding: '2px 8px', borderRadius: '10px', fontSize: '12px' }}>{p.type}</span></td>
                        <td style={{ color: p.allergies !== 'None' ? 'var(--status-danger-text)' : 'var(--color-text-secondary)' }}>{p.allergies}</td>
                        <td style={{ color: 'var(--color-text-secondary)' }}>{p.restrictions || '—'}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {mi === 2 && (
                <button className="btn btn-primary btn-sm" style={{ marginTop: '12px' }} onClick={() => showToast('Meal dispatched to wards')}>Mark dispatched to wards</button>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'meal-log' && (
        <div className="card">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Meal</th><th>Time</th><th>Patient</th><th>Status</th><th>Confirmed by</th><th>Notes</th></tr></thead>
              <tbody>
                {MEAL_LOG.map((log, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{log.meal}</td>
                    <td>{log.time}</td>
                    <td>{log.patient}</td>
                    <td>
                      <span className={`status-badge ${log.status === 'delivered' ? 'success' : log.status === 'refused' ? 'danger' : 'warning'}`}>{log.status}</span>
                    </td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{log.nurse || '—'}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{(log as any).reason || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {showNewPlan && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Create dietary plan</span>
              <button className="modal-close" onClick={() => setShowNewPlan(false)}>✕</button>
            </div>
            <div className="form-group">
              <label className="form-label">Patient (IPD)</label>
              <input className="form-input" placeholder="Patient name or ID" value={newPlan.patient} onChange={e => setNewPlan({ ...newPlan, patient: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Diet type</label>
              <select className="form-select" value={newPlan.type} onChange={e => setNewPlan({ ...newPlan, type: e.target.value })}>
                {DIET_TYPES.map(d => <option key={d}>{d}</option>)}
              </select>
            </div>
            <div className="form-group">
              <label className="form-label">Known allergies</label>
              <input className="form-input" placeholder="e.g. Peanuts, Lactose" value={newPlan.allergies} onChange={e => setNewPlan({ ...newPlan, allergies: e.target.value })} />
            </div>
            <div className="form-group">
              <label className="form-label">Dietary restrictions</label>
              <textarea className="form-textarea" rows={2} placeholder="e.g. No sugar, halal only, no red meat..." value={newPlan.restrictions} onChange={e => setNewPlan({ ...newPlan, restrictions: e.target.value })} />
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowNewPlan(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => {
                if (newPlan.patient) {
                  setDietaryPlans(plans => [...plans, { id: `DP00${plans.length + 1}`, patientId: '', patient: newPlan.patient, ward: 'General Ward', type: newPlan.type, allergies: newPlan.allergies || 'None', restrictions: newPlan.restrictions, doctor: 'Dr. Meera Iyer', meals: { breakfast: '08:00', lunch: '13:00', snack: '16:00', dinner: '19:00' }, status: 'active' }]);
                  setShowNewPlan(false);
                  showToast('Dietary plan created. Kitchen notified.');
                }
              }}>Create plan</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
