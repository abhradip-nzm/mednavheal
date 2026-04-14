import React, { useState } from 'react';
import { Bell, AlertTriangle, CheckCircle, Info, AlertCircle, Settings, Volume2, Smartphone, Mail, MessageSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';

const iconMap: any = { urgent: AlertTriangle, warning: AlertCircle, info: Info, success: CheckCircle };
const colorMap: any = { urgent: 'danger', warning: 'warning', info: 'info', success: 'success' };

const CHANNEL_PREFS = [
  { channel: 'SMS', icon: Smartphone, active: true, desc: 'Critical alerts, OTP, receipts' },
  { channel: 'WhatsApp', icon: MessageSquare, active: true, desc: 'Appointments, reports, status updates' },
  { channel: 'Email', icon: Mail, active: true, desc: 'Discharge summaries, invoices, reports' },
  { channel: 'In-app push', icon: Bell, active: true, desc: 'All real-time updates' },
];

export default function Notifications() {
  const { notifications, markNotificationRead, showToast } = useApp();
  const [activeTab, setActiveTab] = useState('inbox');
  const [channelPrefs, setChannelPrefs] = useState(CHANNEL_PREFS);

  const unread = notifications.filter(n => !n.read);
  const read = notifications.filter(n => n.read);

  const NotifCard: React.FC<{ n: any; dimmed?: boolean }> = ({ n, dimmed = false }) => {
    const Icon = iconMap[n.type] || Info;
    return (
      <div
        onClick={() => !dimmed && markNotificationRead(n.id)}
        style={{ display: 'flex', gap: '14px', padding: '14px 16px', border: `1px solid ${!dimmed ? 'var(--color-border)' : 'var(--color-border)'}`, borderLeft: dimmed ? '1px solid var(--color-border)' : `3px solid var(--status-${colorMap[n.type]}-dot)`, borderRadius: '8px', marginBottom: '8px', background: dimmed ? 'var(--color-bg-page)' : 'white', cursor: dimmed ? 'default' : 'pointer', opacity: dimmed ? 0.65 : 1, transition: 'background 0.15s' }}>
        <div style={{ width: '38px', height: '38px', borderRadius: '50%', background: dimmed ? '#F0F0F0' : `var(--status-${colorMap[n.type]}-bg)`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={16} style={{ color: dimmed ? 'var(--color-text-tertiary)' : `var(--status-${colorMap[n.type]}-text)` }} />
        </div>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontWeight: dimmed ? 400 : 600, fontSize: '14px', color: dimmed ? 'var(--color-text-secondary)' : 'var(--color-text-primary)' }}>{n.title}</div>
          <div style={{ fontSize: '13px', color: 'var(--color-text-secondary)', marginTop: '2px', whiteSpace: 'normal' }}>{n.body}</div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-tertiary)', marginTop: '5px' }}>{n.time}</div>
        </div>
        {!dimmed && <span className={`status-badge ${colorMap[n.type]}`} style={{ alignSelf: 'flex-start', flexShrink: 0 }}>{n.type}</span>}
      </div>
    );
  };

  return (
    <div>
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="page-title">Notifications & Alerts</h1>
          <p className="page-subtitle" style={{ marginBottom: 0 }}>System-generated alerts across all departments and channels</p>
        </div>
        <div className="flex gap-sm">
          {unread.length > 0 && <button className="btn btn-secondary" onClick={() => { notifications.forEach(n => markNotificationRead(n.id)); showToast('All notifications marked as read.'); }}>Mark all read</button>}
        </div>
      </div>

      <div className="grid grid-4" style={{ marginBottom: '20px' }}>
        {[
          { label: 'Unread', value: unread.length, color: 'danger' },
          { label: 'Urgent alerts', value: notifications.filter(n => n.type === 'urgent').length, color: 'danger' },
          { label: 'Warnings', value: notifications.filter(n => n.type === 'warning').length, color: 'warning' },
          { label: 'Info', value: notifications.filter(n => n.type === 'info').length, color: 'info' },
        ].map((m, i) => (
          <div key={i} className="metric-card" style={{ borderLeftColor: `var(--status-${m.color}-dot)` }}>
            <div className="metric-label">{m.label}</div>
            <div className="metric-value" style={{ color: m.value > 0 && m.color !== 'info' ? `var(--status-${m.color}-text)` : 'var(--color-text-primary)' }}>{m.value}</div>
          </div>
        ))}
      </div>

      <div className="tabs">
        {['inbox', 'channels', 'templates'].map(t => (
          <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
            {t === 'inbox' && unread.length > 0 && <span style={{ marginLeft: '6px', background: 'var(--status-danger-dot)', color: 'white', borderRadius: '10px', padding: '1px 7px', fontSize: '11px' }}>{unread.length}</span>}
          </button>
        ))}
      </div>

      {activeTab === 'inbox' && (
        <div>
          {unread.length > 0 && (
            <div style={{ marginBottom: '24px' }}>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Unread — {unread.length}</div>
              {unread.map(n => <NotifCard key={n.id} n={n} />)}
            </div>
          )}
          {read.length > 0 && (
            <div>
              <div style={{ fontSize: '12px', fontWeight: 500, color: 'var(--color-text-secondary)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Earlier</div>
              {read.map(n => <NotifCard key={n.id} n={n} dimmed />)}
            </div>
          )}
          {notifications.length === 0 && (
            <div className="card"><div className="empty-state"><Bell /><p>All caught up — no notifications</p></div></div>
          )}
        </div>
      )}

      {activeTab === 'channels' && (
        <div>
          <div className="info-strip">Notification channels are configured per hospital. Changes apply to all future notifications across this hospital.</div>
          <div className="grid grid-2">
            {channelPrefs.map((ch, i) => (
              <div key={i} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-md">
                    <div style={{ width: '40px', height: '40px', background: 'var(--color-primary-light)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <ch.icon size={20} style={{ color: 'var(--color-primary)' }} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 500 }}>{ch.channel}</div>
                      <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{ch.desc}</div>
                    </div>
                  </div>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
                    <span style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{ch.active ? 'Active' : 'Inactive'}</span>
                    <div onClick={() => {
                      const updated = [...channelPrefs];
                      updated[i] = { ...updated[i], active: !updated[i].active };
                      setChannelPrefs(updated);
                      showToast(`${ch.channel} ${!ch.active ? 'enabled' : 'disabled'}.`);
                    }} style={{ width: '40px', height: '22px', borderRadius: '11px', background: ch.active ? 'var(--color-primary)' : 'var(--color-border)', position: 'relative', cursor: 'pointer', transition: 'background 0.2s' }}>
                      <div style={{ width: '16px', height: '16px', borderRadius: '50%', background: 'white', position: 'absolute', top: '3px', left: ch.active ? '21px' : '3px', transition: 'left 0.2s' }} />
                    </div>
                  </label>
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginTop: '16px' }}>
            <div className="card-header"><span className="card-title">Recipient rules by notification type</span></div>
            <div className="table-wrap">
              <table>
                <thead><tr><th>Notification trigger</th><th>Recipient</th><th>Channel</th><th>Priority</th></tr></thead>
                <tbody>
                  {[
                    { trigger: 'Critical lab result', recipient: 'Doctor (primary)', channel: 'In-app + SMS', priority: 'Urgent — requires acknowledgement' },
                    { trigger: 'Emergency incoming', recipient: 'Doctor + Nurse + Emergency Coordinator', channel: 'In-app + SMS', priority: 'Urgent' },
                    { trigger: 'Abnormal vitals', recipient: 'Doctor + Ward supervisor', channel: 'In-app + SMS', priority: 'Urgent' },
                    { trigger: 'Prescription saved', recipient: 'Pharmacist', channel: 'In-app', priority: 'Normal' },
                    { trigger: 'Lab order raised', recipient: 'Lab technician', channel: 'In-app', priority: 'Normal' },
                    { trigger: 'Appointment reminder', recipient: 'Patient', channel: 'SMS + WhatsApp', priority: 'Normal' },
                    { trigger: 'Pharmacy order ready', recipient: 'Patient', channel: 'SMS + WhatsApp + In-app', priority: 'Normal' },
                    { trigger: 'IPD admission', recipient: 'Nurse + Insurance exec + Kitchen', channel: 'In-app', priority: 'Normal' },
                    { trigger: 'Low stock threshold', recipient: 'Pharmacist + Hospital Admin', channel: 'In-app + Email', priority: 'Normal' },
                    { trigger: 'Insurance query raised', recipient: 'Insurance Executive', channel: 'In-app + Email', priority: 'High' },
                  ].map((r, i) => (
                    <tr key={i}>
                      <td style={{ fontWeight: 500 }}>{r.trigger}</td>
                      <td style={{ color: 'var(--color-text-secondary)', fontSize: '12px' }}>{r.recipient}</td>
                      <td><span className="status-badge neutral">{r.channel}</span></td>
                      <td><span className={`status-badge ${r.priority.includes('Urgent') ? 'danger' : r.priority === 'High' ? 'warning' : 'info'}`}>{r.priority.split(' —')[0]}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'templates' && (
        <div>
          <div className="info-strip">Notification templates are used for SMS and WhatsApp messages. Variables like {'{{patient_name}}'}, {'{{token}}'}, {'{{doctor}}'} are auto-filled at send time.</div>
          <div className="grid grid-2">
            {[
              { name: 'Appointment confirmation', channel: 'SMS + WhatsApp', template: 'Dear {{patient_name}}, your appointment with {{doctor}} is confirmed for {{date}} at {{time}}. Your token: {{token}}. — MedNavHeal' },
              { name: 'Pharmacy order ready', channel: 'SMS + WhatsApp', template: 'Dear {{patient_name}}, your medication is ready for pickup at the pharmacy. Token: {{token}}. Please collect within 2 hours. — MedNavHeal' },
              { name: 'Lab result ready', channel: 'SMS + WhatsApp', template: 'Dear {{patient_name}}, your lab report for {{test_names}} is ready. Download from the app or collect at the lab counter. — MedNavHeal' },
              { name: 'IPD admission confirmed', channel: 'WhatsApp', template: 'Dear {{patient_name}}, you have been admitted to {{ward}}, Room {{room}}. Your wristband ID: {{wristband}}. Please inform family. — MedNavHeal' },
              { name: 'Discharge summary ready', channel: 'WhatsApp + Email', template: 'Dear {{patient_name}}, your discharge summary is ready. Follow-up appointment: {{followup_date}} with {{doctor}}. Take care! — MedNavHeal' },
              { name: 'Bill generated', channel: 'SMS + Email', template: 'Dear {{patient_name}}, your bill of ₹{{amount}} is ready. Please visit the billing counter. Reference: {{bill_id}}. — MedNavHeal' },
            ].map((tmpl, i) => (
              <div key={i} className="card">
                <div className="card-header">
                  <div><div style={{ fontWeight: 500 }}>{tmpl.name}</div><div style={{ fontSize: '12px', color: 'var(--color-text-secondary)' }}>{tmpl.channel}</div></div>
                  <button className="btn btn-ghost btn-sm" onClick={() => showToast('Template editor opened')}>Edit</button>
                </div>
                <div style={{ fontSize: '12px', color: 'var(--color-text-secondary)', background: 'var(--color-bg-page)', padding: '10px', borderRadius: '6px', lineHeight: 1.5 }}>{tmpl.template}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
