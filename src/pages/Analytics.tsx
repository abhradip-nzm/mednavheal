import React, { useState } from 'react';
import { Download, TrendingUp, TrendingDown } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, Legend, AreaChart, Area } from 'recharts';
import { useApp } from '../context/AppContext';

const monthly = [
  { month: 'Nov', opd: 280000, ipd: 1200000, pharmacy: 180000, lab: 95000, tele: 45000, patients: 420 },
  { month: 'Dec', opd: 310000, ipd: 1350000, pharmacy: 210000, lab: 110000, tele: 52000, patients: 385 },
  { month: 'Jan', opd: 340000, ipd: 1580000, pharmacy: 245000, lab: 125000, tele: 68000, patients: 510 },
  { month: 'Feb', opd: 295000, ipd: 1420000, pharmacy: 198000, lab: 108000, tele: 61000, patients: 475 },
  { month: 'Mar', opd: 375000, ipd: 1720000, pharmacy: 268000, lab: 142000, tele: 78000, patients: 560 },
  { month: 'Apr', opd: 185000, ipd: 840000, pharmacy: 134000, lab: 71000, tele: 38000, patients: 312 },
];

const deptPie = [
  { name: 'IPD', value: 840000, color: '#1E5C52' },
  { name: 'OPD', value: 185000, color: '#2D7D6F' },
  { name: 'Pharmacy', value: 134000, color: '#718A56' },
  { name: 'Lab', value: 71000, color: '#3B6D11' },
  { name: 'Tele', value: 38000, color: '#DAE9AD' },
];

const bedWeek = [
  { day: 'Mon', pct: 72 }, { day: 'Tue', pct: 78 }, { day: 'Wed', pct: 82 },
  { day: 'Thu', pct: 85 }, { day: 'Fri', pct: 88 }, { day: 'Sat', pct: 80 }, { day: 'Sun', pct: 77 },
];

const doctorPerf = [
  { name: 'Dr. Anil Kapoor', consults: 145, rating: 4.8, revenue: 116000, satisfaction: 92 },
  { name: 'Dr. Meera Iyer', consults: 210, rating: 4.9, revenue: 105000, satisfaction: 96 },
  { name: 'Dr. Sanjeev Kumar', consults: 98, rating: 4.6, revenue: 68600, satisfaction: 88 },
  { name: 'Dr. Ravi Shankar', consults: 72, rating: 4.7, revenue: 86400, satisfaction: 90 },
  { name: 'Dr. Pooja Singh', consults: 185, rating: 4.8, revenue: 111000, satisfaction: 94 },
  { name: 'Dr. Fatima Khan', consults: 118, rating: 4.5, revenue: 82600, satisfaction: 87 },
];

const claimPipeline = [
  { stage: 'Pre-auth', count: 2 }, { stage: 'Submitted', count: 1 }, { stage: 'Under review', count: 1 },
  { stage: 'Query raised', count: 1 }, { stage: 'Approved', count: 1 }, { stage: 'Settled', count: 8 },
];

export default function Analytics() {
  const { currentRole, showToast } = useApp();
  const [view, setView] = useState(currentRole === 'super-admin' ? 'super-admin' : currentRole === 'investor' ? 'investor' : 'hospital');
  const [dateRange, setDateRange] = useState('april-2026');

  const totalApr = deptPie.reduce((a, b) => a + b.value, 0);

  const KPI = ({ label, value, trend, up, sub }: any) => (
    <div className="metric-card">
      <div className="metric-label">{label}</div>
      <div className="metric-value">{value}</div>
      {trend && <div className={`metric-trend ${up ? 'up' : 'down'}`} style={{ display: 'flex', alignItems: 'center', gap: '3px' }}>
        {up ? <TrendingUp size={11} /> : <TrendingDown size={11} />} {trend}
      </div>}
      {sub && <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{sub}</div>}
    </div>
  );

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Analytics & Reporting</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>Real-time dashboards — all data updates automatically</p>
        </div>
        <div className="flex gap-sm items-center">
          <select className="form-select" style={{ height: '36px', width: 'auto' }} value={dateRange} onChange={e => setDateRange(e.target.value)}>
            <option value="april-2026">April 2026</option>
            <option value="march-2026">March 2026</option>
            <option value="q1-2026">Q1 2026</option>
            <option value="fy-2025">FY 2025-26</option>
          </select>
          <div className="pill-tabs" style={{ marginBottom: 0 }}>
            {['hospital', 'investor', 'super-admin'].map(v => (
              <button key={v} className={`pill-tab ${view === v ? 'active' : ''}`} onClick={() => setView(v)}>
                {v === 'super-admin' ? 'Super admin' : v.charAt(0).toUpperCase() + v.slice(1)}
              </button>
            ))}
          </div>
          <button className="btn btn-secondary" onClick={() => showToast('Report exported as PDF')}><Download size={16} /> Export</button>
        </div>
      </div>

      {/* ── HOSPITAL ADMIN VIEW ── */}
      {view === 'hospital' && (
        <div>
          <div className="grid grid-4" style={{ marginBottom: '24px' }}>
            <KPI label="April revenue" value={`₹${(totalApr / 100000).toFixed(1)}L`} trend="+14% vs March" up={true} />
            <KPI label="OPD patients" value="312" trend="+18% vs March" up={true} sub="17 avg/day" />
            <KPI label="Bed occupancy" value="80%" trend="ICU at 100%" up={false} sub="5/9 beds filled" />
            <KPI label="Claim settlement" value="92%" trend="4 active claims" up={true} sub="Avg 6.2 days" />
          </div>

          <div className="grid grid-3" style={{ marginBottom: '24px' }}>
            <KPI label="Lab TAT compliance" value="94%" trend="+2% vs last month" up={true} sub="Avg 4.2 hrs vs 6hr SLA" />
            <KPI label="Pharmacy fulfillment" value="97.3%" trend="2 substitutions" up={true} sub="This week" />
            <KPI label="Patient NPS" value="78" trend="+5 pts vs last month" up={true} sub="142 responses" />
          </div>

          <div className="grid grid-2" style={{ marginBottom: '24px' }}>
            <div className="card">
              <div className="card-header"><span className="card-title">Monthly revenue by department</span></div>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={monthly} barSize={8}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: 'var(--color-text-secondary)' }} />
                  <YAxis tick={{ fontSize: 11, fill: 'var(--color-text-secondary)' }} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
                  <Tooltip formatter={(v: any) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Bar dataKey="opd" fill="#1E5C52" name="OPD" stackId="a" />
                  <Bar dataKey="ipd" fill="#2D7D6F" name="IPD" stackId="a" />
                  <Bar dataKey="pharmacy" fill="#718A56" name="Pharmacy" stackId="a" />
                  <Bar dataKey="lab" fill="#3B6D11" name="Lab" stackId="a" />
                  <Bar dataKey="tele" fill="#C5D4C2" name="Tele" stackId="a" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Revenue breakdown — {dateRange === 'april-2026' ? 'April 2026' : 'Selected period'}</span></div>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie data={deptPie} cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={3} dataKey="value">
                    {deptPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Legend iconType="circle" iconSize={10} formatter={(v) => <span style={{ fontSize: '12px' }}>{v}</span>} />
                  <Tooltip formatter={(v: any) => `₹${(v / 1000).toFixed(0)}k`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="grid grid-2" style={{ marginBottom: '24px' }}>
            <div className="card">
              <div className="card-header"><span className="card-title">Patient volume trend (6 months)</span></div>
              <ResponsiveContainer width="100%" height={180}>
                <AreaChart data={monthly}>
                  <defs>
                    <linearGradient id="patGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E5C52" stopOpacity={0.15} />
                      <stop offset="95%" stopColor="#1E5C52" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="patients" stroke="var(--color-primary)" fill="url(#patGrad)" strokeWidth={2} name="Patients" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Bed occupancy (this week)</span></div>
              <ResponsiveContainer width="100%" height={180}>
                <LineChart data={bedWeek}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="day" tick={{ fontSize: 12 }} />
                  <YAxis domain={[60, 100]} tick={{ fontSize: 11 }} tickFormatter={v => `${v}%`} />
                  <Tooltip formatter={(v: any) => `${v}%`} />
                  <Line type="monotone" dataKey="pct" stroke="var(--color-primary)" strokeWidth={2} dot={{ fill: 'var(--color-primary)', r: 3 }} name="Occupancy %" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card" style={{ marginBottom: '24px' }}>
            <div className="card-header"><span className="card-title">Doctor performance (April 2026)</span></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Doctor</th><th>Consultations</th><th>Avg satisfaction</th><th>Rating</th><th>Revenue generated</th><th>Trend</th></tr></thead>
                <tbody>
                  {doctorPerf.map((d, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500 }}>{d.name}</td>
                      <td>{d.consults}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <div style={{ width: '60px', height: '6px', background: 'var(--color-border)', borderRadius: '3px' }}>
                            <div style={{ height: '100%', width: `${d.satisfaction}%`, background: d.satisfaction > 90 ? 'var(--status-success-dot)' : 'var(--status-warning-dot)', borderRadius: '3px' }} />
                          </div>
                          <span style={{ fontSize: '12px' }}>{d.satisfaction}%</span>
                        </div>
                      </td>
                      <td><span style={{ color: 'var(--status-warning-text)' }}>★ {d.rating}</span></td>
                      <td style={{ fontWeight: 600 }}>₹{(d.revenue / 1000).toFixed(0)}k</td>
                      <td><span className="status-badge success"><TrendingUp size={10} /> +8%</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="card">
            <div className="card-header"><span className="card-title">Insurance claim pipeline</span></div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {claimPipeline.map((c, i) => (
                <div key={i} style={{ flex: '1', minWidth: '80px', background: 'var(--color-bg-page)', padding: '10px', borderRadius: '8px', textAlign: 'center' }}>
                  <div style={{ fontSize: '22px', fontWeight: 700, color: c.count > 0 ? 'var(--color-primary)' : 'var(--color-text-tertiary)' }}>{c.count}</div>
                  <div style={{ fontSize: '11px', color: 'var(--color-text-secondary)', marginTop: '2px' }}>{c.stage}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ── INVESTOR VIEW ── */}
      {view === 'investor' && (
        <div>
          <div className="info-strip">Investor view — aggregate KPIs only. No patient identifiable or clinical data is visible in this view.</div>
          <div className="grid grid-3" style={{ marginBottom: '24px' }}>
            <KPI label="Bed occupancy rate" value="80%" trend="+5% vs last month" up={true} />
            <KPI label="Daily patient volume" value="~47 OPD / 5 IPD" sub="April daily average" />
            <KPI label="Monthly revenue" value={`₹${(totalApr / 100000).toFixed(1)}L`} trend="+14% MoM" up={true} />
            <KPI label="Claim settlement rate" value="92%" trend="Within SLA" up={true} />
            <KPI label="MoM revenue growth" value="+14%" trend="March → April" up={true} />
            <KPI label="IPD revenue share" value="66%" sub="Highest margin segment" />
          </div>
          <div className="grid grid-2">
            <div className="card">
              <div className="card-header"><span className="card-title">6-month revenue trend</span></div>
              <ResponsiveContainer width="100%" height={240}>
                <AreaChart data={monthly}>
                  <defs>
                    <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#1E5C52" stopOpacity={0.2} />
                      <stop offset="95%" stopColor="#1E5C52" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${(v / 100000).toFixed(0)}L`} />
                  <Tooltip formatter={(v: any) => `₹${(v / 1000).toFixed(0)}k`} />
                  <Area type="monotone" dataKey="ipd" stroke="#1E5C52" fill="url(#revGrad)" strokeWidth={2} name="IPD" />
                  <Line type="monotone" dataKey="opd" stroke="#2D7D6F" strokeWidth={2} dot={false} name="OPD" />
                  <Legend />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">Department revenue split</span></div>
              <ResponsiveContainer width="100%" height={240}>
                <PieChart>
                  <Pie data={deptPie} cx="50%" cy="50%" outerRadius={90} dataKey="value">
                    {deptPie.map((e, i) => <Cell key={i} fill={e.color} />)}
                  </Pie>
                  <Legend iconType="circle" />
                  <Tooltip formatter={(v: any) => `₹${(v / 1000).toFixed(0)}k`} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      )}

      {/* ── SUPER ADMIN VIEW ── */}
      {view === 'super-admin' && (
        <div>
          <div className="info-strip">Super admin — cross-hospital aggregated view. Drill into individual hospitals by clicking their row.</div>
          <div className="grid grid-4" style={{ marginBottom: '24px' }}>
            <KPI label="Hospitals on platform" value="3" sub="All active" />
            <KPI label="Platform revenue (Apr)" value="₹38.4L" trend="+12% MoM" up={true} />
            <KPI label="Total IPD beds" value="248" sub="Across all hospitals" />
            <KPI label="Platform uptime" value="99.97%" trend="SLA: 99.9%" up={true} />
          </div>

          <div className="card" style={{ marginBottom: '16px' }}>
            <div className="card-header"><span className="card-title">Hospital performance comparison — April 2026</span></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Hospital</th><th>Location</th><th>Beds</th><th>Occupancy</th><th>OPD patients</th><th>Revenue</th><th>Claim settlement</th><th>Status</th></tr></thead>
                <tbody>
                  {[
                    { name: 'MedNavHeal City', loc: 'Noida, UP', beds: 85, occ: 80, opd: 312, rev: 127, claims: 92, status: 'active' },
                    { name: 'MedNavHeal South', loc: 'Bangalore, KA', beds: 110, occ: 73, opd: 428, rev: 152, claims: 95, status: 'active' },
                    { name: 'MedNavHeal West', loc: 'Andheri, MH', beds: 53, occ: 88, opd: 267, rev: 105, claims: 88, status: 'active' },
                  ].map((h, i) => (
                    <tr key={i} style={{ cursor: 'pointer' }} onClick={() => showToast(`Drilling into ${h.name} data...`)}>
                      <td style={{ fontWeight: 500 }}>{h.name}</td>
                      <td style={{ color: 'var(--color-text-secondary)' }}>{h.loc}</td>
                      <td>{h.beds}</td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <div style={{ width: '50px', height: '6px', background: 'var(--color-border)', borderRadius: '3px' }}>
                            <div style={{ height: '100%', width: `${h.occ}%`, background: h.occ > 85 ? 'var(--status-warning-dot)' : 'var(--color-primary)', borderRadius: '3px' }} />
                          </div>
                          <span style={{ fontSize: '12px', fontWeight: 600 }}>{h.occ}%</span>
                        </div>
                      </td>
                      <td>{h.opd}</td>
                      <td style={{ fontWeight: 600 }}>₹{h.rev}k</td>
                      <td>
                        <span className={`status-badge ${h.claims >= 90 ? 'success' : 'warning'}`}>{h.claims}%</span>
                      </td>
                      <td><span className="status-badge success">{h.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="grid grid-2">
            <div className="card">
              <div className="card-header"><span className="card-title">Cross-hospital revenue comparison</span></div>
              <ResponsiveContainer width="100%" height={200}>
                <BarChart data={[{ name: 'City', rev: 127 }, { name: 'South', rev: 152 }, { name: 'West', rev: 105 }]} barSize={40}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                  <XAxis dataKey="name" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `₹${v}k`} />
                  <Tooltip formatter={(v: any) => `₹${v}k`} />
                  <Bar dataKey="rev" fill="var(--color-primary)" name="Revenue" />
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="card">
              <div className="card-header"><span className="card-title">System health — all integrations</span></div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
                {[
                  { s: 'API gateway', lat: '42ms' }, { s: 'Database', lat: '8ms' },
                  { s: 'SMS (Twilio)', lat: '210ms' }, { s: 'WhatsApp API', lat: '180ms' },
                  { s: 'Razorpay', lat: '95ms' }, { s: 'FHIR endpoint', lat: '125ms' },
                ].map((srv, i) => (
                  <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 10px', border: '1px solid var(--color-border)', borderRadius: '6px', fontSize: '12px' }}>
                    <span>{srv.s}</span>
                    <div className="flex gap-sm items-center">
                      <span style={{ color: 'var(--color-text-secondary)' }}>{srv.lat}</span>
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--status-success-dot)', display: 'inline-block' }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
