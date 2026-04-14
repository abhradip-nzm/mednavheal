import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, UserCheck, AlertTriangle, Pill, BedDouble, TrendingUp, Activity, Clock } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { BEDS, DOCTORS, EMERGENCY_CASES, PHARMACY_INVENTORY } from '../data/mockData';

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

export default function Dashboard() {
  const navigate = useNavigate();
  const occupied = BEDS.filter(b => b.status === 'occupied').length;
  const vacant = BEDS.filter(b => b.status === 'vacant').length;
  const lowStock = PHARMACY_INVENTORY.filter(m => m.stock <= m.reorderAt).length;

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Good morning, Admin</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Tuesday, 14 April 2026 — City Hospital, Noida</p>
        </div>
        <span style={{ fontSize: '12px', background: 'var(--status-success-bg)', color: 'var(--status-success-text)', padding: '4px 12px', borderRadius: '20px', fontWeight: 500 }}>● System online</span>
      </div>

      {EMERGENCY_CASES.filter(e => e.status === 'incoming').length > 0 && (
        <div className="alert alert-danger" style={{ cursor: 'pointer' }} onClick={() => navigate('/emergency')}>
          <AlertTriangle size={16} />
          <div><strong>Active emergency incoming</strong> — Ambulance AMB-01 ETA 5 min. Head trauma patient. Click to manage.</div>
        </div>
      )}

      <div className="grid grid-4" style={{ marginBottom: '24px' }}>
        {[
          { label: 'OPD patients today', value: '47', trend: '+8 from yesterday', dir: 'up', icon: UserCheck, action: () => navigate('/opd') },
          { label: 'Beds occupied', value: `${occupied}/${BEDS.length}`, trend: `${vacant} beds available`, dir: 'up', icon: BedDouble, action: () => navigate('/ipd') },
          { label: 'Active emergencies', value: '2', trend: '1 critical', dir: 'down', icon: AlertTriangle, action: () => navigate('/emergency') },
          { label: 'Today\'s revenue', value: '₹1.35L', trend: '+12% vs yesterday', dir: 'up', icon: TrendingUp, action: () => navigate('/billing') },
        ].map((m, i) => (
          <div key={i} className="metric-card" style={{ cursor: 'pointer' }} onClick={m.action}>
            <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
              <span className="metric-label">{m.label}</span>
              <m.icon size={16} style={{ color: 'var(--color-primary)' }} />
            </div>
            <div className="metric-value">{m.value}</div>
            <div className={`metric-trend ${m.dir}`}>{m.trend}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-3" style={{ marginBottom: '24px' }}>
        <div className="metric-card">
          <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
            <span className="metric-label">Pharmacy stock alerts</span>
            <Pill size={16} style={{ color: 'var(--color-primary)' }} />
          </div>
          <div className="metric-value">{lowStock}</div>
          <div className="metric-trend down">{lowStock} items below reorder</div>
        </div>
        <div className="metric-card">
          <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
            <span className="metric-label">Teleconsults today</span>
            <Activity size={16} style={{ color: 'var(--color-primary)' }} />
          </div>
          <div className="metric-value">6</div>
          <div className="metric-trend up">2 upcoming</div>
        </div>
        <div className="metric-card">
          <div className="flex items-center justify-between" style={{ marginBottom: '8px' }}>
            <span className="metric-label">Pending insurance claims</span>
            <Clock size={16} style={{ color: 'var(--color-primary)' }} />
          </div>
          <div className="metric-value">4</div>
          <div className="metric-trend down">1 query raised</div>
        </div>
      </div>

      <div className="grid grid-2" style={{ marginBottom: '24px' }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Weekly revenue breakdown</span>
          </div>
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
          <div className="card-header">
            <span className="card-title">Patient volume trend (6 months)</span>
          </div>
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
