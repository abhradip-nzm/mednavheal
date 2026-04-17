import React, { useState } from 'react';
import { User, Phone, MapPin, Shield, Heart, Users, Bell, LogOut, ChevronRight, Edit3, Plus } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { useNavigate } from 'react-router-dom';

const PATIENT_DETAILS = {
  name: 'Priya Mehta',
  dob: 'Jun 18, 1997',
  age: 28,
  gender: 'Female',
  blood: 'A+',
  phone: '9765432109',
  email: 'priya.mehta@gmail.com',
  address: '14B, Lotus Society, Andheri West, Mumbai – 400053',
  insurance: false,
  emergencyContacts: [
    { name: 'Ravi Mehta', relation: 'Father', phone: '9876543210' },
    { name: 'Sunita Mehta', relation: 'Mother', phone: '9876543211' },
  ],
  allergies: ['Penicillin'],
  conditions: ['Mild anemia (under management)'],
};

export default function PatientProfile() {
  const { showToast, logout } = useApp();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <div>
      {/* Profile header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px', marginBottom: '20px' }}>
        <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'linear-gradient(135deg, #1E5C52, #2D8073)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '22px', fontWeight: 700, color: 'white', flexShrink: 0 }}>PM</div>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#2D3748' }}>{PATIENT_DETAILS.name}</div>
          <div style={{ fontSize: '12px', color: '#718096' }}>Patient ID: P002 · {PATIENT_DETAILS.age}y · {PATIENT_DETAILS.gender}</div>
        </div>
        <button style={{ marginLeft: 'auto', background: '#F7FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '7px', display: 'flex', cursor: 'pointer' }} onClick={() => showToast('Profile edit mode — (demo only)')}>
          <Edit3 size={15} color="#718096" />
        </button>
      </div>

      {/* Personal details */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid #EDF2F7', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <User size={14} color="#1E5C52" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#2D3748' }}>Personal Information</span>
        </div>
        {[
          ['Date of birth', PATIENT_DETAILS.dob],
          ['Blood group', PATIENT_DETAILS.blood],
          ['Phone', PATIENT_DETAILS.phone],
          ['Email', PATIENT_DETAILS.email],
        ].map(([label, value]) => (
          <div key={label} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 14px', borderBottom: '1px solid #EDF2F7', fontSize: '13px' }}>
            <span style={{ color: '#718096' }}>{label}</span>
            <span style={{ fontWeight: 500, color: '#2D3748' }}>{value}</span>
          </div>
        ))}
        <div style={{ padding: '10px 14px', fontSize: '13px' }}>
          <div style={{ color: '#718096', marginBottom: '3px' }}>Address</div>
          <div style={{ color: '#2D3748', fontWeight: 500, display: 'flex', gap: '6px' }}><MapPin size={13} color="#A0AEC0" style={{ flexShrink: 0, marginTop: '1px' }} />{PATIENT_DETAILS.address}</div>
        </div>
      </div>

      {/* Health summary */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid #EDF2F7', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Heart size={14} color="#E53E3E" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#2D3748' }}>Health Summary</span>
        </div>
        <div style={{ padding: '10px 14px', borderBottom: '1px solid #EDF2F7' }}>
          <div style={{ fontSize: '12px', color: '#718096', marginBottom: '6px' }}>Known allergies</div>
          {PATIENT_DETAILS.allergies.map((a, i) => (
            <span key={i} style={{ display: 'inline-block', background: '#FFF5F5', color: '#C53030', border: '1px solid #FC8181', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 500, marginRight: '6px' }}>{a}</span>
          ))}
        </div>
        <div style={{ padding: '10px 14px' }}>
          <div style={{ fontSize: '12px', color: '#718096', marginBottom: '6px' }}>Ongoing conditions</div>
          {PATIENT_DETAILS.conditions.map((c, i) => (
            <span key={i} style={{ display: 'inline-block', background: '#FFFAF0', color: '#C05621', border: '1px solid #F6AD55', borderRadius: '20px', padding: '2px 10px', fontSize: '12px', fontWeight: 500 }}>{c}</span>
          ))}
        </div>
      </div>

      {/* Insurance */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid #EDF2F7', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Shield size={14} color="#6B46C1" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#2D3748' }}>Insurance</span>
        </div>
        <div style={{ padding: '14px' }}>
          {PATIENT_DETAILS.insurance ? (
            <div style={{ fontSize: '13px', color: '#276749' }}>Insurance details available</div>
          ) : (
            <div>
              <div style={{ fontSize: '13px', color: '#718096', marginBottom: '10px' }}>No insurance linked. You are currently on self-pay mode.</div>
              <button onClick={() => showToast('Insurance addition form opened — (demo only)')}
                style={{ display: 'flex', alignItems: 'center', gap: '6px', background: '#FAF5FF', color: '#6B46C1', border: '1px solid #D6BCFA', borderRadius: '8px', padding: '9px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit' }}>
                <Plus size={13} /> Add insurance
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Emergency contacts */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid #EDF2F7', display: 'flex', alignItems: 'center', justify: 'space-between', gap: '8px' }}>
          <Users size={14} color="#2B6CB0" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#2D3748' }}>Emergency Contacts</span>
        </div>
        {PATIENT_DETAILS.emergencyContacts.map((contact, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderBottom: i < PATIENT_DETAILS.emergencyContacts.length - 1 ? '1px solid #EDF2F7' : 'none', fontSize: '13px' }}>
            <div>
              <div style={{ fontWeight: 500, color: '#2D3748' }}>{contact.name}</div>
              <div style={{ fontSize: '11px', color: '#718096' }}>{contact.relation}</div>
            </div>
            <span style={{ color: '#718096', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Phone size={11} /> {contact.phone}
            </span>
          </div>
        ))}
      </div>

      {/* Settings */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', overflow: 'hidden', marginBottom: '14px' }}>
        <div style={{ padding: '12px 14px', borderBottom: '1px solid #EDF2F7', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Bell size={14} color="#718096" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#2D3748' }}>Settings</span>
        </div>
        {[
          'Appointment reminders (SMS)',
          'Medication reminders (app)',
          'Lab report notifications',
          'Billing alerts',
        ].map((setting, i) => (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 14px', borderBottom: i < 3 ? '1px solid #EDF2F7' : 'none' }}>
            <span style={{ fontSize: '13px', color: '#4A5568' }}>{setting}</span>
            <div style={{ width: '40px', height: '22px', background: '#1E5C52', borderRadius: '11px', position: 'relative', cursor: 'pointer' }} onClick={() => showToast('Setting updated')}>
              <div style={{ width: '18px', height: '18px', background: 'white', borderRadius: '50%', position: 'absolute', top: '2px', right: '2px', boxShadow: '0 1px 3px rgba(0,0,0,0.2)' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Sign out */}
      <button onClick={handleLogout}
        style={{ width: '100%', background: '#FFF5F5', color: '#C53030', border: '1px solid #FC8181', borderRadius: '10px', padding: '13px', fontSize: '13px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', fontFamily: 'inherit', marginBottom: '20px' }}>
        <LogOut size={15} /> Sign out
      </button>
    </div>
  );
}
