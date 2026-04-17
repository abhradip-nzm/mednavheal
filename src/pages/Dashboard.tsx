import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users, UserCheck, AlertTriangle, Pill, BedDouble, TrendingUp, Activity,
  Clock, FlaskConical, Shield, CreditCard, Truck, CheckCircle, FileText,
  BarChart3, Building2, Settings,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend,
} from 'recharts';
import { BEDS, DOCTORS, PATIENTS, PRESCRIPTIONS } from '../data/mockData';
import { useApp, CREDENTIALS } from '../context/AppContext';

// ─── Shared chart data ──────────────────────────────────────────────────────
const revenueData = [
  { day: 'Mon', opd: 24000, ipd: 85000, pharmacy: 18000, lab: 12000 },
  { day: 'Tue', opd: 31000, ipd: 92000, pharmacy: 22000, lab: 15000 },
  { day: 'Wed', opd: 28000, ipd: 78000, pharmacy: 19000, lab: 11000 },
  { day: 'Thu', opd: 35000, ipd: 105000, pharmacy: 25000, lab: 18000 },
  { day: 'Fri', opd: 42000, ipd: 115000, pharmacy: 28000, lab: 20000 },
  { day: 'Sat', opd: 38000, ipd: 98000, pharmacy: 24000, lab: 16000 },
  { day: 'Today', opd: 29000, ipd: 72000, pharmacy: 20000, lab: 14000 },
];
const patientTrend = [
  { month: 'Nov', patients: 420 }, { month: 'Dec', patients: 385 },
  { month: 'Jan', patients: 510 }, { month: 'Feb', patients: 475 },
  { month: 'Mar', patients: 560 }, { month: 'Apr', patients: 312 },
];
const deptPie = [
  { name: 'IPD', value: 840000, color: '#1E5C52' },
  { name: 'OPD', value: 185000, color: '#2D7D6F' },
  { name: 'Pharmacy', value: 134000, color: '#718A56' },
  { name: 'Lab', value: 71000, color: '#3B6D11' },
  { name: 'Tele', value: 38000, color: '#DAE9AD' },
];
const IPD_PATIENTS = [
  { id: 'IP001', patient: 'Rahul Sharma',   doctor: 'Dr. Anil Kapoor',   ward: 'Semi-Private C', room: '402', admitted: '2026-04-09', diagnosis: 'Acute MI',           status: 'stable',   wristband: 'WB001' },
  { id: 'IP002', patient: 'Arjun Patel',    doctor: 'Dr. Sanjeev Kumar', ward: 'General Ward A', room: '101', admitted: '2026-04-10', diagnosis: 'Knee arthroplasty', status: 'post-op',  wristband: 'WB002' },
  { id: 'IP003', patient: 'Sunita Rao',     doctor: 'Dr. Ravi Shankar',  ward: 'ICU',            room: '301', admitted: '2026-04-11', diagnosis: 'Acute stroke',      status: 'critical', wristband: 'WB003' },
  { id: 'IP004', patient: 'Lakshmi Nair',   doctor: 'Dr. Meera Iyer',    ward: 'General Ward A', room: '103', admitted: '2026-04-12', diagnosis: 'COPD exacerbation',status: 'improving',wristband: 'WB004' },
  { id: 'IP005', patient: 'Mohammed Irfan', doctor: 'Dr. Pooja Singh',   ward: 'Private Ward B', room: '201', admitted: '2026-04-13', diagnosis: 'Typhoid fever',     status: 'stable',   wristband: 'WB005' },
];

// ─── Metric card helper ─────────────────────────────────────────────────────
const MetricCard = ({ label, value, trend, dir, sub, icon: Icon, onClick }: any) => (
  <div className="metric-card" style={{ cursor: onClick ? 'pointer' : 'default' }} onClick={onClick}>
    <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
      <span className="metric-label">{label}</span>
      {Icon && <Icon size={16} style={{ color: 'var(--color-primary)' }} />}
    </div>
    <div className="metric-value">{value}</div>
    {trend && <div className={`metric-trend ${dir || 'up'}`}>{trend}</div>}
    {sub && <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{sub}</div>}
  </div>
);

// ─── Main component ─────────────────────────────────────────────────────────
export default function Dashboard() {
  const navigate = useNavigate();
  const { currentRole, opdQueue, inventory, labOrders, claims, emergencyCases } = useApp();
  const cred = CREDENTIALS.find(c => c.role === currentRole);

  const occupied = BEDS.filter(b => b.status === 'occupied').length;
  const vacant   = BEDS.filter(b => b.status === 'vacant').length;
  const lowStock = inventory.filter((m: any) => m.stock <= m.reorderAt).length;

  // ── DOCTOR ──────────────────────────────────────────────────────────────
  if (currentRole === 'doctor') {
    const myQueue   = opdQueue.filter((t: any) => t.doctor === 'Dr. Meera Iyer');
    const myIPD     = IPD_PATIENTS.filter(p => p.doctor === 'Dr. Meera Iyer');
    const myLabs    = labOrders.filter((o: any) => o.doctor === 'Dr. Meera Iyer');
    const pending   = myLabs.filter((o: any) => o.status !== 'completed').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Dr. Meera Iyer</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>General Medicine · Tuesday, 15 April 2026</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● On duty</span>
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="OPD queue" value={myQueue.filter((t: any) => t.status === 'waiting').length} trend={`${myQueue.filter((t:any)=>t.status==='current').length} in consultation`} icon={UserCheck} onClick={() => navigate('/opd')} />
          <MetricCard label="My IPD patients" value={myIPD.length} trend={`${myIPD.filter(p=>p.status==='critical').length} critical`} dir={myIPD.filter(p=>p.status==='critical').length > 0 ? 'down':'up'} icon={BedDouble} onClick={() => navigate('/ipd')} />
          <MetricCard label="Lab results pending" value={pending} trend="Awaiting review" dir={pending > 0 ? 'down' : 'up'} icon={FlaskConical} onClick={() => navigate('/lab')} />
          <MetricCard label="Upcoming teleconsults" value={2} trend="Today" icon={Activity} onClick={() => navigate('/teleconsult')} />
        </div>

        <div className="grid grid-2" style={{ marginBottom: '24px' }}>
          <div className="card">
            <div className="card-header">
              <span className="card-title">My OPD queue</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/opd')}>Open OPD</button>
            </div>
            {myQueue.length === 0 && <div className="empty-state" style={{ padding: '24px' }}><UserCheck size={32} /><p>No patients in queue</p></div>}
            {myQueue.map((t: any) => (
              <div key={t.token} className="flex items-center justify-between" style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div className="flex items-center gap-sm">
                  <div className={`queue-token ${t.status === 'current' ? 'current' : ''}`} style={{ width: '40px', height: '40px', fontSize: '13px' }}>{t.token}</div>
                  <div>
                    <div style={{ fontWeight: 500, fontSize: '13px' }}>{t.patient}</div>
                    <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{t.status === 'current' ? 'In consultation' : `~${t.waitTime} min wait`}</div>
                  </div>
                </div>
                <span className={`status-badge ${t.status === 'current' ? 'success' : 'warning'}`}>{t.status}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">My IPD patients</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/ipd')}>View all</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Patient</th><th>Ward</th><th>Diagnosis</th><th>Status</th></tr></thead>
                <tbody>
                  {myIPD.map(p => (
                    <tr key={p.id}>
                      <td style={{ fontWeight: 500 }}>{p.patient}</td>
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{p.ward}, Rm {p.room}</td>
                      <td>{p.diagnosis}</td>
                      <td><span className={`status-badge ${p.status === 'critical' ? 'danger' : p.status === 'stable' ? 'success' : p.status === 'improving' ? 'info' : 'warning'}`}>{p.status}</span></td>
                    </tr>
                  ))}
                  {myIPD.length === 0 && <tr><td colSpan={4} style={{ textAlign: 'center', color: 'var(--color-text-tertiary)', padding: '20px 0' }}>No IPD patients assigned</td></tr>}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="card-title">Quick actions</span></div>
          <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/opd')}><UserCheck size={16} /> Open consultation</button>
            <button className="btn btn-secondary" onClick={() => navigate('/ipd')}><FileText size={16} /> Ward rounds</button>
            <button className="btn btn-secondary" onClick={() => navigate('/teleconsult')}><Activity size={16} /> Join teleconsult</button>
            <button className="btn btn-secondary" onClick={() => navigate('/lab')}><FlaskConical size={16} /> View lab results</button>
            <button className="btn btn-secondary" onClick={() => navigate('/records')}><FileText size={16} /> Medical records</button>
          </div>
        </div>
      </div>
    );
  }

  // ── NURSE ────────────────────────────────────────────────────────────────
  if (currentRole === 'nurse') {
    const myWardPatients = IPD_PATIENTS.filter(p => p.ward === 'General Ward A');
    const critical = myWardPatients.filter(p => p.status === 'critical').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Sister Anjali</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>General Ward A · Morning shift 07:00 – 15:00</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● On shift</span>
        </div>

        {critical > 0 && (
          <div className="alert alert-danger" style={{ marginBottom: '20px' }}>
            <AlertTriangle size={16} />
            <strong>{critical} critical patient{critical > 1 ? 's' : ''} in your ward</strong> — Immediate monitoring required. Inform duty doctor.
          </div>
        )}

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Ward patients" value={myWardPatients.length} trend="General Ward A" icon={Users} onClick={() => navigate('/ipd')} />
          <MetricCard label="Vitals pending" value={3} trend="Due in next 30 min" dir="down" icon={Activity} onClick={() => navigate('/ipd')} />
          <MetricCard label="Medications due" value={4} trend="2 urgent" dir="down" icon={Pill} onClick={() => navigate('/ipd')} />
          <MetricCard label="Meals pending" value={2} trend="Lunch not confirmed" dir="down" icon={CheckCircle} onClick={() => navigate('/dietary')} />
        </div>

        <div className="grid grid-2" style={{ marginBottom: '24px' }}>
          <div className="card">
            <div className="card-header">
              <span className="card-title">Patient care tasks</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/ipd')}>Nursing view</button>
            </div>
            {myWardPatients.map(p => (
              <div key={p.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{p.patient}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>Rm {p.room} · {p.wristband} · {p.diagnosis}</div>
                </div>
                <div className="flex gap-sm">
                  <span className={`status-badge ${p.status === 'critical' ? 'danger' : p.status === 'improving' ? 'info' : 'success'}`}>{p.status}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">Shift handover summary</span>
            </div>
            <div className="timeline">
              {[
                { time: '07:00', note: 'Shift started. All patients reviewed with night nurse.' },
                { time: '07:30', note: 'Vitals recorded for Rahul Sharma (402) and Lakshmi Nair (103). All within range.' },
                { time: '08:00', note: 'Breakfast delivered to Arjun Patel and Lakshmi Nair. Lakshmi refused — nausea. Doctor notified.' },
                { time: '08:45', note: 'Morning medications administered. Rahul Sharma: Amlodipine + Losartan. Arjun Patel: Diclofenac.' },
              ].map((e, i) => (
                <div key={i} className="timeline-item">
                  <div className="timeline-time">{e.time}</div>
                  <div className="timeline-content">{e.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // ── PHARMACIST ──────────────────────────────────────────────────────────
  if (currentRole === 'pharmacist') {
    const nearExpiry = inventory.filter((m: any) => {
      const exp = new Date(m.expiry + '-01');
      return (exp.getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30) <= 3;
    });
    const ORDERS = [
      { id: 'PO001', patient: 'Priya Mehta', type: 'OPD', drugs: 'Paracetamol 500mg, Cetirizine', status: 'pending', time: '10:32' },
      { id: 'PO002', patient: 'Arjun Patel', type: 'IPD', drugs: 'Diclofenac 50mg', status: 'ready', time: '09:15' },
      { id: 'PO003', patient: 'Mohammed Irfan', type: 'IPD', drugs: 'Cefixime 200mg, ORS', status: 'preparing', time: '11:05' },
    ];
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Sachin Nair</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Pharmacy · Shift 08:00 – 20:00</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● Pharmacy open</span>
        </div>

        {lowStock > 0 && (
          <div className="alert alert-warning">
            <AlertTriangle size={16} />
            <strong>{lowStock} item{lowStock>1?'s':''} below reorder threshold</strong> — Reorder alert sent to admin.
          </div>
        )}

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="New orders" value={ORDERS.filter(o=>o.status==='pending').length} trend="Awaiting processing" dir="down" icon={Pill} onClick={() => navigate('/pharmacy')} />
          <MetricCard label="Preparing" value={ORDERS.filter(o=>o.status==='preparing').length} trend="In progress" icon={Activity} onClick={() => navigate('/pharmacy')} />
          <MetricCard label="Low stock alerts" value={lowStock} trend={`${lowStock} items`} dir={lowStock>0?'down':'up'} icon={AlertTriangle} onClick={() => navigate('/pharmacy')} />
          <MetricCard label="Near expiry (3 mo)" value={nearExpiry.length} trend="Requires attention" dir={nearExpiry.length>0?'down':'up'} icon={Clock} onClick={() => navigate('/pharmacy')} />
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Pending orders</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/pharmacy')}>Full queue</button>
            </div>
            {ORDERS.map(o => (
              <div key={o.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{o.patient} <span style={{ fontWeight: 400, color: 'var(--color-text-secondary)', fontSize: '12px' }}>— {o.type}</span></div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{o.drugs} · {o.time}</div>
                </div>
                <span className={`status-badge ${o.status === 'ready' ? 'success' : o.status === 'preparing' ? 'info' : 'warning'}`}>{o.status}</span>
              </div>
            ))}
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">Stock alerts</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/pharmacy')}>View inventory</button>
            </div>
            {inventory.filter((m:any) => m.stock <= m.reorderAt).map((m: any) => (
              <div key={m.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{m.name}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{m.stock} left · reorder at {m.reorderAt}</div>
                </div>
                <span className="status-badge danger">Low stock</span>
              </div>
            ))}
            {lowStock === 0 && <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '13px' }}>All stock levels healthy</div>}
          </div>
        </div>
      </div>
    );
  }

  // ── LAB TECHNICIAN ───────────────────────────────────────────────────────
  if (currentRole === 'lab') {
    const pending   = labOrders.filter((o: any) => o.status === 'pending').length;
    const collected = labOrders.filter((o: any) => o.status === 'sample-collected').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Rajan Verma</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Pathology Lab · Shift 08:00 – 16:00</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● Lab open</span>
        </div>

        <div className="alert alert-danger">
          <AlertTriangle size={16} />
          <strong>Critical result pending acknowledgement</strong> — Troponin I critically elevated for Arjun Patel. Doctor must acknowledge.
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Pending samples" value={pending} trend="Awaiting collection" dir={pending>0?'down':'up'} icon={FlaskConical} onClick={() => navigate('/lab')} />
          <MetricCard label="Samples processing" value={collected} trend="In lab" icon={Activity} onClick={() => navigate('/lab')} />
          <MetricCard label="Home collections today" value={2} trend="1 in-progress" icon={Truck} onClick={() => navigate('/lab')} />
          <MetricCard label="Critical flags" value={1} trend="Requires doctor ack" dir="down" icon={AlertTriangle} onClick={() => navigate('/lab')} />
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Lab order queue</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/lab')}>Full queue</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Order ID</th><th>Patient</th><th>Tests</th><th>Priority</th><th>Status</th></tr></thead>
                <tbody>
                  {labOrders.map((o: any) => {
                    const pt = PATIENTS.find(p => p.id === o.patientId);
                    return (
                      <tr key={o.id}>
                        <td style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--color-text-secondary)' }}>{o.id}</td>
                        <td style={{ fontWeight: 500 }}>{pt?.name}</td>
                        <td style={{ fontSize: '12px' }}>{o.tests.slice(0,2).join(', ')}{o.tests.length > 2 ? ` +${o.tests.length-2}` : ''}</td>
                        <td><span className={`status-badge ${o.priority === 'urgent' ? 'danger' : 'neutral'}`}>{o.priority}</span></td>
                        <td><span className={`status-badge ${o.status === 'completed' ? 'success' : o.status === 'sample-collected' ? 'warning' : 'info'}`}>{o.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><span className="card-title">Today's home collections</span></div>
            {[
              { patient: 'Mohammed Irfan', address: 'Sector 15, Noida', tests: 'Widal, Typhoid IgM', slot: '11:00–12:00', status: 'in-progress' },
              { patient: 'Ananya Roy',      address: 'Rajouri Garden',  tests: 'HbA1c, Fasting glucose', slot: '14:00–15:00', status: 'pending' },
            ].map((hc, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{hc.patient}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{hc.address} · {hc.slot}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{hc.tests}</div>
                </div>
                <span className={`status-badge ${hc.status === 'in-progress' ? 'warning' : 'info'}`}>{hc.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── FRONT DESK ───────────────────────────────────────────────────────────
  if (currentRole === 'front-desk') {
    const waiting = opdQueue.filter((t: any) => t.status === 'waiting').length;
    const current = opdQueue.filter((t: any) => t.status === 'current').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Poornima Rao</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Reception · Tuesday, 15 April 2026</p>
          </div>
          <div className="flex gap-sm">
            <button className="btn btn-primary" onClick={() => navigate('/opd')}>Register patient</button>
          </div>
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="OPD queue (waiting)" value={waiting} trend="Across all doctors" dir={waiting>10?'down':'up'} icon={UserCheck} onClick={() => navigate('/opd')} />
          <MetricCard label="In consultation" value={current} trend="Active now" icon={Activity} onClick={() => navigate('/opd')} />
          <MetricCard label="Registered today" value={47} trend="+8 from yesterday" icon={Users} onClick={() => navigate('/opd')} />
          <MetricCard label="Available beds" value={vacant} trend={`${occupied} occupied`} icon={BedDouble} onClick={() => navigate('/ipd')} />
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Queue by doctor</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/opd')}>Manage queue</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Doctor</th><th>Specialty</th><th>Waiting</th><th>Status</th></tr></thead>
                <tbody>
                  {DOCTORS.map(d => {
                    const q = opdQueue.filter((t: any) => t.doctor === d.name);
                    return (
                      <tr key={d.id}>
                        <td style={{ fontWeight: 500 }}>{d.name}</td>
                        <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{d.specialty}</td>
                        <td>{q.filter((t: any) => t.status === 'waiting').length}</td>
                        <td><span className={`status-badge ${d.status === 'available' ? 'success' : d.status === 'busy' ? 'warning' : 'neutral'}`}>{d.status}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header">
              <span className="card-title">Today's appointments</span>
            </div>
            {[
              { time: '09:00', patient: 'Ananya Roy',   doctor: 'Dr. Ravi Shankar', type: 'Follow-up' },
              { time: '10:00', patient: 'Sarah Johnson', doctor: 'Dr. Anil Kapoor',  type: 'Teleconsult' },
              { time: '11:00', patient: 'Walk-in',       doctor: 'Dr. Meera Iyer',   type: 'Walk-in' },
              { time: '14:00', patient: 'Vikram Nair',   doctor: 'Dr. Sanjeev Kumar',type: 'Follow-up' },
            ].map((a, i) => (
              <div key={i} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{a.patient}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{a.time} · {a.doctor}</div>
                </div>
                <span className="status-badge info">{a.type}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── INSURANCE EXECUTIVE ──────────────────────────────────────────────────
  if (currentRole === 'insurance') {
    const preAuthPending = claims.filter((c: any) => c.status === 'pre-auth-pending').length;
    const queryRaised    = claims.filter((c: any) => c.status === 'query-raised').length;
    const submitted      = claims.filter((c: any) => c.status === 'submitted').length;
    const approved       = claims.filter((c: any) => c.status === 'approved' || c.status === 'settled').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Good morning, Ajay Sharma</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Insurance & Claims · Finance Dept.</p>
          </div>
          <button className="btn btn-primary" onClick={() => navigate('/insurance')}>View all claims</button>
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Pre-auth pending" value={preAuthPending} trend="Needs submission" dir={preAuthPending>0?'down':'up'} icon={Shield} onClick={() => navigate('/insurance')} />
          <MetricCard label="Claims submitted" value={submitted} trend="Awaiting insurer" icon={FileText} onClick={() => navigate('/insurance')} />
          <MetricCard label="Queries raised" value={queryRaised} trend="Needs response" dir={queryRaised>0?'down':'up'} icon={AlertTriangle} onClick={() => navigate('/insurance')} />
          <MetricCard label="Approved / settled" value={approved} trend="This month" icon={CheckCircle} onClick={() => navigate('/insurance')} />
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Claims requiring action</span>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/insurance')}>Full claims view</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Patient</th><th>Insurer</th><th>Claim amount</th><th>Status</th><th>Action needed</th></tr></thead>
              <tbody>
                {claims.map((c: any) => (
                  <tr key={c.id}>
                    <td style={{ fontWeight: 500 }}>{c.patient}</td>
                    <td>{c.insurer}</td>
                    <td style={{ fontWeight: 600 }}>₹{c.claimAmt.toLocaleString()}</td>
                    <td><span className={`status-badge ${c.status === 'approved' || c.status === 'settled' ? 'success' : c.status === 'query-raised' ? 'danger' : c.status === 'submitted' ? 'info' : 'warning'}`}>{c.status}</span></td>
                    <td style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>
                      {c.status === 'pre-auth-pending' ? 'Submit to insurer' : c.status === 'query-raised' ? 'Respond to query' : c.status === 'submitted' ? 'Awaiting response' : 'Record settlement'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  }

  // ── EMERGENCY COORDINATOR ────────────────────────────────────────────────
  if (currentRole === 'emergency') {
    const AMBULANCES = [
      { id: 'AMB-01', driver: 'Ramesh Kumar',  status: 'dispatched', location: 'NH-8 near toll' },
      { id: 'AMB-02', driver: 'Suresh Yadav',  status: 'available',  location: 'Hospital bay' },
      { id: 'AMB-03', driver: 'Suresh Pillai', status: 'dispatched', location: 'Vasant Vihar' },
      { id: 'AMB-04', driver: 'Vinod Sharma',  status: 'maintenance',location: 'Workshop' },
    ];
    const critical = emergencyCases.filter((e: any) => e.severity === 'critical').length;
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Emergency Operations Centre</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Real-time emergency management — every second matters</p>
          </div>
          <button className="btn btn-danger" onClick={() => navigate('/emergency')}><AlertTriangle size={16} /> Log emergency</button>
        </div>

        {critical > 0 && (
          <div className="alert alert-danger">
            <AlertTriangle size={16} />
            <strong>{critical} critical emergency active</strong> — Immediate attention required. Doctor and nursing team alerted.
          </div>
        )}

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Active cases" value={emergencyCases.length} trend={`${critical} critical`} dir={critical>0?'down':'up'} icon={AlertTriangle} onClick={() => navigate('/emergency')} />
          <MetricCard label="Available ambulances" value={AMBULANCES.filter(a=>a.status==='available').length} trend={`${AMBULANCES.filter(a=>a.status==='dispatched').length} dispatched`} icon={Truck} onClick={() => navigate('/emergency')} />
          <MetricCard label="Available bays" value={4} trend="2 occupied" icon={BedDouble} onClick={() => navigate('/emergency')} />
          <MetricCard label="Response avg." value="8 min" trend="Last 7 days" icon={Clock} />
        </div>

        <div className="grid grid-2">
          <div className="card">
            <div className="card-header">
              <span className="card-title">Active emergencies</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/emergency')}>Manage</button>
            </div>
            {emergencyCases.map((ec: any) => (
              <div key={ec.id} style={{ padding: '12px 0', borderBottom: '1px solid var(--color-border)' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '4px' }}>
                  <div style={{ fontWeight: 600, fontSize: '13px' }}>{ec.patient}</div>
                  <span className={`status-badge ${ec.severity === 'critical' ? 'danger' : 'warning'}`}>{ec.severity}</span>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{ec.nature}</div>
                <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '2px' }}>Logged {ec.logged} · {ec.status}</div>
              </div>
            ))}
            {emergencyCases.length === 0 && <div style={{ padding: '20px 0', textAlign: 'center', color: 'var(--color-text-tertiary)', fontSize: '13px' }}>No active emergencies</div>}
          </div>

          <div className="card">
            <div className="card-header"><span className="card-title">Ambulance fleet</span></div>
            {AMBULANCES.map(a => (
              <div key={a.id} style={{ padding: '10px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontWeight: 500, fontSize: '13px' }}>{a.id} — {a.driver}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{a.location}</div>
                </div>
                <span className={`status-badge ${a.status === 'available' ? 'success' : a.status === 'dispatched' ? 'warning' : 'neutral'}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // ── SUPER ADMIN ──────────────────────────────────────────────────────────
  if (currentRole === 'super-admin') {
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Platform Administration</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Cross-hospital management — MedNavHeal Platform</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-info-bg)', color: 'var(--status-info-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● Super Admin</span>
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Hospitals on platform" value={3} trend="All active" icon={Building2} onClick={() => navigate('/admin')} />
          <MetricCard label="Total registered users" value={48} trend="Across all hospitals" icon={Users} onClick={() => navigate('/admin')} />
          <MetricCard label="Platform uptime" value="99.97%" trend="Last 30 days" icon={Activity} />
          <MetricCard label="Active incidents" value={0} trend="System healthy" icon={AlertTriangle} />
        </div>

        <div className="grid grid-2" style={{ marginBottom: '24px' }}>
          <div className="card">
            <div className="card-header">
              <span className="card-title">Hospital overview</span>
              <button className="btn btn-ghost btn-sm" onClick={() => navigate('/analytics')}>Analytics</button>
            </div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Hospital</th><th>City</th><th>Users</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { name: 'City Hospital', city: 'Noida',   users: 22, status: 'active' },
                    { name: 'Metro Clinic',  city: 'Delhi',   users: 18, status: 'active' },
                    { name: 'Green Health',  city: 'Mumbai',  users: 8,  status: 'active' },
                  ].map((h, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500 }}>{h.name}</td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{h.city}</td>
                      <td>{h.users}</td>
                      <td><span className="status-badge success">{h.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><span className="card-title">System health</span></div>
            {[
              { service: 'API Gateway',        status: 'operational', latency: '45ms' },
              { service: 'Database cluster',   status: 'operational', latency: '12ms' },
              { service: 'Auth service',        status: 'operational', latency: '23ms' },
              { service: 'Notification service',status: 'operational', latency: '67ms' },
              { service: 'File storage',        status: 'operational', latency: '89ms' },
            ].map((s, i) => (
              <div key={i} style={{ padding: '8px 0', borderBottom: '1px solid var(--color-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                <span>{s.service}</span>
                <div className="flex gap-sm items-center">
                  <span style={{ fontSize: '11px', color: 'var(--color-text-tertiary)' }}>{s.latency}</span>
                  <span className="status-badge success">{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-header"><span className="card-title">Quick platform actions</span></div>
          <div className="flex gap-sm" style={{ flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => navigate('/admin')}><Settings size={16} /> Platform config</button>
            <button className="btn btn-secondary" onClick={() => navigate('/analytics')}><BarChart3 size={16} /> Cross-hospital analytics</button>
            <button className="btn btn-secondary" onClick={() => navigate('/admin')}><Users size={16} /> Manage hospitals</button>
          </div>
        </div>
      </div>
    );
  }

  // ── INVESTOR ─────────────────────────────────────────────────────────────
  if (currentRole === 'investor') {
    const totalMTD = deptPie.reduce((a, b) => a + b.value, 0);
    return (
      <div>
        <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
          <div>
            <h1 className="page-title">Investor Dashboard</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>Read-only KPI view — April 2026 · City Hospital, Noida</p>
          </div>
          <span style={{ fontSize: '12px', background: 'var(--status-info-bg)', color: 'var(--status-info-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>Read only</span>
        </div>

        <div className="grid grid-4" style={{ marginBottom: '24px' }}>
          <MetricCard label="Revenue MTD" value={`₹${(totalMTD/100000).toFixed(1)}L`} trend="+18% vs last month" icon={TrendingUp} />
          <MetricCard label="Patient volume (Apr)" value={312} trend="+12% vs Mar" icon={Users} />
          <MetricCard label="Bed occupancy" value="78%" trend="Avg this month" icon={BedDouble} />
          <MetricCard label="EBITDA margin" value="24.3%" trend="+2.1pp YoY" icon={Activity} />
        </div>

        <div className="grid grid-2" style={{ marginBottom: '24px' }}>
          <div className="card">
            <div className="card-header"><span className="card-title">Monthly revenue trend</span></div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={patientTrend}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} />
                <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }} />
                <Tooltip />
                <Line type="monotone" dataKey="patients" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)', r: 3 }} name="Patients" />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div className="card">
            <div className="card-header"><span className="card-title">Revenue by department (Apr)</span></div>
            <ResponsiveContainer width="100%" height={220}>
              <PieChart>
                <Pie data={deptPie} cx="50%" cy="50%" innerRadius={55} outerRadius={85} paddingAngle={3} dataKey="value">
                  {deptPie.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Legend iconType="circle" iconSize={10} formatter={(v) => <span style={{ fontSize: '12px' }}>{v}</span>} />
                <Tooltip formatter={(v: any) => `₹${(v/1000).toFixed(0)}k`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-3">
          {[
            { label: 'OPD revenue', value: '₹1.85L', sub: 'April 2026', trend: '+8%' },
            { label: 'IPD revenue', value: '₹8.40L', sub: 'April 2026', trend: '+22%' },
            { label: 'Pharmacy revenue', value: '₹1.34L', sub: 'April 2026', trend: '+5%' },
          ].map((m, i) => (
            <div key={i} className="metric-card">
              <div className="metric-label">{m.label}</div>
              <div className="metric-value">{m.value}</div>
              <div className="metric-trend up">{m.trend} vs last month</div>
              <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)' }}>{m.sub}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // ── ADMIN (default) ──────────────────────────────────────────────────────
  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Good morning, Admin</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Tuesday, 15 April 2026 — City Hospital, Noida</p>
        </div>
        <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● System online</span>
      </div>

      {emergencyCases.filter((e: any) => e.status === 'incoming').length > 0 && (
        <div className="alert alert-danger" style={{ cursor: 'pointer' }} onClick={() => navigate('/emergency')}>
          <AlertTriangle size={16} />
          <div><strong>Active emergency incoming</strong> — Ambulance AMB-01 ETA 5 min. Head trauma patient. Click to manage.</div>
        </div>
      )}

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'OPD patients today',    value: '47',                             trend: '+8 from yesterday',      dir: 'up',   icon: UserCheck,  action: () => navigate('/opd') },
          { label: 'Beds occupied',          value: `${occupied}/${BEDS.length}`,    trend: `${vacant} beds available`,dir: 'up',  icon: BedDouble,  action: () => navigate('/ipd') },
          { label: 'Active emergencies',     value: String(emergencyCases.length),   trend: `${emergencyCases.filter((e:any)=>e.severity==='critical').length} critical`, dir: 'down', icon: AlertTriangle, action: () => navigate('/emergency') },
          { label: "Today's revenue",        value: '₹1.35L',                        trend: '+12% vs yesterday',      dir: 'up',   icon: TrendingUp, action: () => navigate('/billing') },
        ].map((m, i) => (
          <MetricCard key={i} label={m.label} value={m.value} trend={m.trend} dir={m.dir} icon={m.icon} onClick={m.action} />
        ))}
      </div>

      <div className="grid grid-3" style={{ marginBottom: '24px' }}>
        <MetricCard label="Pharmacy stock alerts" value={lowStock} trend={`${lowStock} items below reorder`} dir="down" icon={Pill} onClick={() => navigate('/pharmacy')} />
        <MetricCard label="Teleconsults today" value={6} trend="2 upcoming" icon={Activity} onClick={() => navigate('/teleconsult')} />
        <MetricCard label="Pending insurance claims" value={claims.length} trend="1 query raised" dir="down" icon={Clock} onClick={() => navigate('/insurance')} />
      </div>

      <div className="grid grid-2" style={{ marginBottom: '24px' }}>
        <div className="card">
          <div className="card-header"><span className="card-title">Weekly revenue breakdown</span></div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={revenueData} barSize={8}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }} tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} />
              <Tooltip formatter={(v: any) => [`₹${v.toLocaleString()}`, '']} />
              <Bar dataKey="opd" fill="var(--color-primary)" name="OPD" />
              <Bar dataKey="ipd" fill="var(--color-sage)" name="IPD" />
              <Bar dataKey="pharmacy" fill="var(--color-mint-dark)" name="Pharmacy" />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="card">
          <div className="card-header"><span className="card-title">Patient volume trend (6 months)</span></div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={patientTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} />
              <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }} />
              <Tooltip />
              <Line type="monotone" dataKey="patients" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)', r: 3 }} name="Patients" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-2">
        <div className="card">
          <div className="card-header">
            <span className="card-title">Doctor queue status</span>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/opd')}>View OPD</button>
          </div>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Doctor</th><th>Specialty</th><th>Queue</th><th>Status</th></tr></thead>
              <tbody>
                {DOCTORS.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 500 }}>{d.name}</td>
                    <td style={{ color: 'var(--color-text-secondary)' }}>{d.specialty}</td>
                    <td>{d.queue} waiting</td>
                    <td><span className={`status-badge ${d.status === 'available' ? 'success' : d.status === 'busy' ? 'warning' : 'neutral'}`}>{d.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <span className="card-title">Bed occupancy by ward</span>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate('/ipd')}>View IPD</button>
          </div>
          {['General Ward A', 'Private Ward B', 'Semi-Private C', 'ICU'].map(ward => {
            const wardBeds = BEDS.filter(b => b.ward === ward);
            const occ = wardBeds.filter(b => b.status === 'occupied').length;
            const pct = Math.round((occ / wardBeds.length) * 100);
            return (
              <div key={ward} style={{ marginBottom: '14px' }}>
                <div className="flex items-center justify-between" style={{ marginBottom: '4px' }}>
                  <span style={{ fontSize: '13px' }}>{ward}</span>
                  <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{occ}/{wardBeds.length} beds</span>
                </div>
                <div style={{ height: '6px', background: 'var(--color-bg-page)', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${pct}%`, background: pct > 80 ? 'var(--status-danger-dot)' : 'var(--color-primary)', borderRadius: '3px', transition: 'width 0.3s' }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
