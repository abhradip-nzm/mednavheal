import React, { useState } from 'react';
import { Settings, Plus, Building2, Users, Stethoscope, BedDouble, FlaskConical, Shield } from 'lucide-react';
import { STAFF, DOCTORS } from '../data/mockData';
import { useApp } from '../context/AppContext';

export default function Admin() {
  const { showToast, currentRole } = useApp();
  const [activeTab, setActiveTab] = useState('overview');
  const [showAddStaff, setShowAddStaff] = useState(false);
  const [showAddDoctor, setShowAddDoctor] = useState(false);
  const [newStaff, setNewStaff] = useState({ name: '', role: 'Nurse', dept: '', phone: '' });
  const [newDoctor, setNewDoctor] = useState({ name: '', specialty: '', fee: '', schedule: '' });

  const isSuperAdmin = currentRole === 'super-admin';

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Admin & Configuration</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>
            {isSuperAdmin ? 'Super admin — platform-wide configuration and hospital management' : 'Hospital admin — departments, staff, fees, and system configuration'}
          </p>
        </div>
      </div>

      <div className="tabs">
        {(isSuperAdmin
          ? ['overview', 'hospitals', 'integrations', 'roles', 'audit-log']
          : ['overview', 'staff', 'doctors', 'departments', 'fees', 'audit-log']
        ).map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.replace('-', ' ').replace(/^\w/, c => c.toUpperCase())}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div>
          <div className="grid grid-3" style={{ marginBottom: '24px' }}>
            {(isSuperAdmin ? [
              { label: 'Hospitals on platform', value: 3, icon: Building2, sub: 'All active' },
              { label: 'Total registered users', value: 48, icon: Users, sub: 'Across all hospitals' },
              { label: 'Platform uptime', value: '99.97%', icon: Settings, sub: 'Last 30 days' },
            ] : [
              { label: 'Total staff', value: STAFF.length, icon: Users, sub: 'Active accounts' },
              { label: 'Doctors', value: DOCTORS.length, icon: Stethoscope, sub: 'In all departments' },
              { label: 'Departments', value: 8, icon: Building2, sub: 'Configured' },
            ]).map((m, i) => (
              <div key={i} className="metric-card">
                <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
                  <span className="metric-label">{m.label}</span>
                  <m.icon size={16} style={{ color: 'var(--color-primary)' }} />
                </div>
                <div className="metric-value">{m.value}</div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{m.sub}</div>
              </div>
            ))}
          </div>

          {!isSuperAdmin && (
            <div className="grid grid-2">
              <div className="card">
                <div className="card-header">
                  <span className="card-title">Quick actions</span>
                </div>
                {[
                  { label: 'Add new staff member', action: () => setShowAddStaff(true), icon: Users },
                  { label: 'Add doctor & schedule', action: () => setShowAddDoctor(true), icon: Stethoscope },
                  { label: 'Configure lab test catalog', action: () => showToast('Lab catalog opened'), icon: FlaskConical },
                  { label: 'Manage insurance providers', action: () => showToast('Insurance providers opened'), icon: Shield },
                  { label: 'Set notification templates', action: () => showToast('Notification templates opened'), icon: Settings },
                  { label: 'Manage bed categories', action: () => showToast('Bed management opened'), icon: BedDouble },
                ].map((action, i) => (
                  <button key={i} className="flex items-center gap-md" style={{ width: '100%', padding: '10px 0', background: 'none', border: 'none', borderBottom: i < 5 ? '1px solid var(--color-border)' : 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' }} onClick={action.action}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--color-primary-light)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                      <action.icon size={16} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <span style={{ fontSize: '14px', color: 'var(--color-text-primary)' }}>{action.label}</span>
                  </button>
                ))}
              </div>
              <div className="card">
                <div className="card-header"><span className="card-title">Recent activity</span></div>
                <div className="timeline">
                  {[
                    { time: 'Today 11:00', action: 'Staff account created — Sister Rekha Singh (Nurse, ICU)' },
                    { time: 'Today 09:30', action: 'OPD fee updated — Dr. Ravi Shankar: ₹1200' },
                    { time: 'Apr 13, 16:00', action: 'Insurance provider added — Bajaj Allianz' },
                    { time: 'Apr 13, 10:00', action: 'Lab catalog updated — Added 5 new tests' },
                    { time: 'Apr 12, 09:00', action: 'Ward configuration updated — Semi-Private C rooms added' },
                  ].map((a, i) => (
                    <div key={i} className="timeline-item">
                      <div className="timeline-time">{a.time}</div>
                      <div className="timeline-content">{a.action}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === 'staff' && !isSuperAdmin && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{STAFF.length} staff members</span>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddStaff(true)}><Plus size={14} /> Add staff</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Role</th><th>Department</th><th>Shift</th><th>Phone</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  {STAFF.map(s => (
                    <tr key={s.id}>
                      <td style={{ fontWeight: 500 }}>{s.name}</td>
                      <td><span className="status-badge neutral">{s.role}</span></td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{s.dept}</td>
                      <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{s.shift}</td>
                      <td>{s.phone}</td>
                      <td><span className="status-badge success">{s.status}</span></td>
                      <td>
                        <div className="flex gap-sm">
                          <button className="btn btn-ghost btn-sm" onClick={() => showToast('Staff profile opened')}>Edit</button>
                          <button className="btn btn-danger btn-sm" onClick={() => showToast('Account deactivated')}>Deactivate</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'doctors' && !isSuperAdmin && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>{DOCTORS.length} doctors</span>
            <button className="btn btn-primary btn-sm" onClick={() => setShowAddDoctor(true)}><Plus size={14} /> Add doctor</button>
          </div>
          <div className="card">
            <div className="table-wrap">
              <table>
                <thead><tr><th>Name</th><th>Specialty</th><th>Department</th><th>Schedule</th><th>OPD fee</th><th>Actions</th></tr></thead>
                <tbody>
                  {DOCTORS.map(d => (
                    <tr key={d.id}>
                      <td style={{ fontWeight: 500 }}>{d.name}</td>
                      <td>{d.specialty}</td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{d.dept}</td>
                      <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{d.schedule}</td>
                      <td style={{ fontWeight: 600 }}>₹{d.fee}</td>
                      <td>
                        <div className="flex gap-sm">
                          <button className="btn btn-ghost btn-sm" onClick={() => showToast('Doctor profile opened')}>Edit</button>
                          <button className="btn btn-ghost btn-sm" onClick={() => showToast('Schedule updated')}>Schedule</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'departments' && !isSuperAdmin && (
        <div className="grid grid-3">
          {['General Medicine', 'Cardiology', 'Orthopedics', 'Pediatrics', 'Neurology', 'Gynecology', 'Pathology', 'Radiology'].map((dept, i) => (
            <div key={i} className="card">
              <div style={{ fontWeight: 600, marginBottom: '4px' }}>{dept}</div>
              <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', marginBottom: '10px' }}>
                {DOCTORS.filter(d => d.dept === dept).length} doctor(s) · {Math.floor(Math.random() * 3) + 1} staff
              </div>
              <span className="status-badge success">active</span>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'fees' && !isSuperAdmin && (
        <div className="card">
          <div className="card-header">
            <span className="card-title">Fee configuration</span>
            <button className="btn btn-primary btn-sm" onClick={() => showToast('Fee updated')}>Save changes</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Doctor / service</th><th>Type</th><th>Current fee</th><th>Edit</th></tr></thead>
              <tbody>
                {DOCTORS.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.name}</td>
                    <td><span className="status-badge neutral">OPD consultation</span></td>
                    <td><input className="form-input" defaultValue={d.fee} style={{ width: '100px', height: '30px', fontSize: '13px' }} /></td>
                    <td><button className="btn btn-ghost btn-sm" onClick={() => showToast('Fee updated')}>Save</button></td>
                  </tr>
                ))}
                {[{ name: 'General Ward per night', type: 'IPD room', fee: 2000 }, { name: 'Semi-Private per night', type: 'IPD room', fee: 3500 }, { name: 'Private per night', type: 'IPD room', fee: 5000 }, { name: 'ICU per night', type: 'IPD room', fee: 15000 }].map((r, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{r.name}</td>
                    <td><span className="status-badge neutral">{r.type}</span></td>
                    <td><input className="form-input" defaultValue={r.fee} style={{ width: '100px', height: '30px', fontSize: '13px' }} /></td>
                    <td><button className="btn btn-ghost btn-sm" onClick={() => showToast('Fee updated')}>Save</button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'integrations' && isSuperAdmin && (
        <div className="grid grid-2">
          {[
            { name: 'SMS gateway', provider: 'Twilio', status: 'active', key: 'Configured', desc: 'Patient and staff SMS notifications' },
            { name: 'WhatsApp Business API', provider: 'Meta', status: 'active', key: 'Configured', desc: 'Rich WhatsApp notifications for patients' },
            { name: 'Email service', provider: 'SendGrid', status: 'active', key: 'Configured', desc: 'Email receipts, reports, and notifications' },
            { name: 'Payment gateway', provider: 'Razorpay', status: 'active', key: 'Configured', desc: 'INR and international payment processing' },
            { name: 'FHIR endpoint', provider: 'HL7 FHIR R4', status: 'active', key: 'Configured', desc: 'International health record portability' },
            { name: 'Push notifications', provider: 'Firebase FCM', status: 'active', key: 'Configured', desc: 'Mobile app push alerts' },
          ].map((int, i) => (
            <div key={i} className="card">
              <div className="card-header">
                <div>
                  <div style={{ fontWeight: 600 }}>{int.name}</div>
                  <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{int.provider} · {int.desc}</div>
                </div>
                <span className="status-badge success">{int.status}</span>
              </div>
              <div className="flex gap-sm">
                <button className="btn btn-secondary btn-sm" onClick={() => showToast('Integration settings opened')}>Configure</button>
                <button className="btn btn-ghost btn-sm" onClick={() => showToast('Connection test passed ✓')}>Test connection</button>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'roles' && isSuperAdmin && (
        <div className="card">
          <div className="card-header"><span className="card-title">Role permissions matrix</span></div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Module</th>
                  {['Doctor', 'Nurse', 'Pharmacist', 'Lab Tech', 'Front Desk', 'Insurance', 'Admin', 'Super Admin'].map(r => <th key={r}>{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {['Patient records', 'Prescription write', 'Lab orders', 'Billing', 'Insurance claims', 'Inventory', 'Analytics', 'User management'].map((mod, i) => (
                  <tr key={i}>
                    <td style={{ fontWeight: 500 }}>{mod}</td>
                    {[
                      [true, false, false, false, false, false, false, false],
                      [true, false, false, false, false, false, false, false],
                      [true, true, false, true, false, false, false, false],
                      [false, false, false, false, true, true, true, true],
                      [false, false, false, false, false, true, true, true],
                      [false, false, true, false, false, false, true, true],
                      [false, false, false, false, false, false, true, true],
                      [false, false, false, false, false, false, true, true],
                    ][i].map((perm, j) => (
                      <td key={j} style={{ textAlign: 'center' }}>
                        <span style={{ color: perm ? 'var(--status-success-text)' : 'var(--color-text-tertiary)', fontSize: '16px' }}>{perm ? '✓' : '—'}</span>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'audit-log' && (
        <div className="card">
          <div className="card-header"><span className="card-title">System audit log</span></div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Module</th><th>IP</th></tr></thead>
              <tbody>
                {[
                  { time: '2026-04-14 11:05', user: 'Admin', action: 'Staff account created — Rekha Singh', module: 'User management', ip: '192.168.1.1' },
                  { time: '2026-04-14 10:30', user: 'Admin', action: 'Fee updated — Dr. Anil Kapoor: ₹800', module: 'Billing config', ip: '192.168.1.1' },
                  { time: '2026-04-14 09:00', user: 'Super Admin', action: 'Hospital entity created — MedNavHeal West', module: 'Hospitals', ip: '10.0.0.1' },
                  { time: '2026-04-13 16:00', user: 'Admin', action: 'Insurance provider added — Bajaj Allianz', module: 'Insurance config', ip: '192.168.1.1' },
                ].map((l, i) => (
                  <tr key={i}>
                    <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{l.time}</td>
                    <td style={{ fontWeight: 500 }}>{l.user}</td>
                    <td>{l.action}</td>
                    <td><span className="status-badge neutral">{l.module}</span></td>
                    <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{l.ip}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'hospitals' && isSuperAdmin && (
        <div>
          <div className="flex items-center justify-between" style={{ marginBottom: '16px' }}>
            <span style={{ color: 'var(--color-text-secondary)', fontSize: '13px' }}>3 hospitals on platform</span>
            <button className="btn btn-primary btn-sm" onClick={() => showToast('New hospital entity created')}><Plus size={14} /> Add hospital</button>
          </div>
          <div className="grid grid-2">
            {[
              { name: 'MedNavHeal City, Noida', admin: 'Dr. Rajesh Gupta', beds: 85, since: '2024-01', status: 'active' },
              { name: 'MedNavHeal South, Bangalore', admin: 'Dr. Priya Venkat', beds: 110, since: '2024-06', status: 'active' },
              { name: 'MedNavHeal West, Mumbai', admin: 'Dr. Amit Thakur', beds: 53, since: '2025-03', status: 'active' },
            ].map((h, i) => (
              <div key={i} className="card">
                <div className="card-header">
                  <div>
                    <div style={{ fontWeight: 600 }}>{h.name}</div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>Admin: {h.admin} · {h.beds} beds · Since {h.since}</div>
                  </div>
                  <span className="status-badge success">{h.status}</span>
                </div>
                <div className="flex gap-sm">
                  <button className="btn btn-secondary btn-sm" onClick={() => showToast('Hospital settings opened')}>Manage</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast('Admin credentials reset')}>Reset admin</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Add Staff Modal */}
      {showAddStaff && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Add staff member</span>
              <button className="modal-close" onClick={() => setShowAddStaff(false)}>✕</button>
            </div>
            <div className="form-group"><label className="form-label">Full name *</label><input className="form-input" placeholder="Staff member's full name" value={newStaff.name} onChange={e => setNewStaff({ ...newStaff, name: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Role</label>
              <select className="form-select" value={newStaff.role} onChange={e => setNewStaff({ ...newStaff, role: e.target.value })}>
                {['Nurse', 'Lab Technician', 'Pharmacist', 'Front Desk', 'Insurance Executive', 'Emergency Coordinator', 'Ward Boy', 'Kitchen Staff'].map(r => <option key={r}>{r}</option>)}
              </select>
            </div>
            <div className="form-group"><label className="form-label">Department</label><input className="form-input" placeholder="Assigned department" value={newStaff.dept} onChange={e => setNewStaff({ ...newStaff, dept: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Phone / login contact</label><input className="form-input" placeholder="Mobile number" value={newStaff.phone} onChange={e => setNewStaff({ ...newStaff, phone: e.target.value })} /></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddStaff(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Staff account created. Login credentials sent via SMS.'); setShowAddStaff(false); }}>Create account</button>
            </div>
          </div>
        </div>
      )}

      {/* Add Doctor Modal */}
      {showAddDoctor && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <span className="modal-title">Add doctor</span>
              <button className="modal-close" onClick={() => setShowAddDoctor(false)}>✕</button>
            </div>
            <div className="form-group"><label className="form-label">Full name *</label><input className="form-input" placeholder="Dr. Full Name" value={newDoctor.name} onChange={e => setNewDoctor({ ...newDoctor, name: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Specialty</label><input className="form-input" placeholder="e.g. Cardiology" value={newDoctor.specialty} onChange={e => setNewDoctor({ ...newDoctor, specialty: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">OPD consultation fee (₹)</label><input type="number" className="form-input" placeholder="500" value={newDoctor.fee} onChange={e => setNewDoctor({ ...newDoctor, fee: e.target.value })} /></div>
            <div className="form-group"><label className="form-label">Schedule</label><input className="form-input" placeholder="e.g. Mon-Fri 09:00-13:00" value={newDoctor.schedule} onChange={e => setNewDoctor({ ...newDoctor, schedule: e.target.value })} /></div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowAddDoctor(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={() => { showToast('Doctor profile created and added to system.'); setShowAddDoctor(false); }}>Add doctor</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
