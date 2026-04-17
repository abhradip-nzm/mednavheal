import React, { useState } from 'react';
import { FileText, FlaskConical, Download, ChevronDown, ChevronUp, AlertTriangle } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const LAB_RESULTS = [
  {
    id: 'LB004',
    test: 'MRI Brain',
    date: 'Apr 13, 2026',
    doctor: 'Dr. Pradeep Menon',
    status: 'ready',
    result: 'Normal study. No acute intracranial abnormality. Mild periventricular white matter changes, non-specific.',
    critical: false,
    values: [
      { name: 'Brain parenchyma', value: 'Normal signal', normal: 'Normal', flag: '' },
      { name: 'Ventricles', value: 'Normal size', normal: 'Normal', flag: '' },
      { name: 'White matter', value: 'Mild changes', normal: 'Normal', flag: 'low' },
    ],
  },
  {
    id: 'LB003',
    test: 'EEG (Electroencephalogram)',
    date: 'Apr 13, 2026',
    doctor: 'Dr. Pradeep Menon',
    status: 'ready',
    result: 'Normal EEG. No epileptiform discharges detected.',
    critical: false,
    values: [
      { name: 'Background activity', value: 'Normal alpha rhythm', normal: '8-13 Hz', flag: '' },
      { name: 'Epileptiform activity', value: 'None detected', normal: 'None', flag: '' },
    ],
  },
  {
    id: 'LB001',
    test: 'CBC (Complete Blood Count)',
    date: 'Apr 14, 2026',
    doctor: 'Dr. Anil Kapoor',
    status: 'ready',
    result: 'Mild leukocytosis consistent with viral infection.',
    critical: false,
    values: [
      { name: 'Hemoglobin', value: '11.8 g/dL', normal: '12-16', flag: 'low' },
      { name: 'WBC', value: '11.2 × 10³/µL', normal: '4-11', flag: 'high' },
      { name: 'Platelets', value: '245 × 10³/µL', normal: '150-400', flag: '' },
      { name: 'RBC', value: '4.1 × 10⁶/µL', normal: '4-5.5', flag: '' },
    ],
  },
];

const PRESCRIPTIONS = [
  {
    id: 'RX002',
    date: 'Apr 14, 2026',
    doctor: 'Dr. Anil Kapoor',
    diagnosis: 'Viral fever, mild upper respiratory infection',
    drugs: [
      { name: 'Paracetamol 500mg', instructions: 'Take 1 tablet every 8 hours after food for 5 days', refills: 0 },
      { name: 'Cetirizine 10mg', instructions: 'Take 1 tablet at bedtime for 5 days', refills: 0 },
      { name: 'ORS Sachet', instructions: 'Mix 1 sachet in 1L water, sip throughout the day', refills: 2 },
    ],
    notes: 'Rest advised. Drink plenty of fluids. Return if fever persists beyond 3 days or worsens.',
    status: 'dispensed',
  },
  {
    id: 'RX001',
    date: 'Mar 10, 2026',
    doctor: 'Dr. Anil Kapoor',
    diagnosis: 'Upper respiratory infection (bacterial)',
    drugs: [
      { name: 'Amoxicillin 500mg', instructions: 'Take 1 capsule every 8 hours for 7 days', refills: 0 },
      { name: 'Cough syrup (Bromhexine)', instructions: '2 teaspoons 3 times daily after food', refills: 1 },
    ],
    notes: 'Complete the full antibiotic course. Avoid cold drinks.',
    status: 'dispensed',
  },
];

const DOCUMENTS = [
  { name: 'Discharge_Summary_Apr14_2026.pdf', type: 'Discharge summary', date: 'Apr 14, 2026', size: '128 KB' },
  { name: 'MRI_Brain_Report_Apr13.pdf', type: 'Radiology report', date: 'Apr 13, 2026', size: '2.4 MB' },
  { name: 'EEG_Report_Apr13.pdf', type: 'Neurology report', date: 'Apr 13, 2026', size: '340 KB' },
];

export default function PatientRecords() {
  const { showToast } = useApp();
  const [activeTab, setActiveTab] = useState<'labs' | 'prescriptions' | 'documents'>('labs');
  const [expandedLab, setExpandedLab] = useState<string | null>('LB004');
  const [expandedRx, setExpandedRx] = useState<string | null>('RX002');

  return (
    <div>
      <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', background: '#F7FAFC', borderRadius: '10px', padding: '4px' }}>
        {(['labs', 'prescriptions', 'documents'] as const).map(t => (
          <button key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, padding: '8px', borderRadius: '8px', border: 'none', background: activeTab === t ? 'white' : 'transparent', color: activeTab === t ? '#1E5C52' : '#718096', fontWeight: activeTab === t ? 700 : 400, fontSize: '12px', cursor: 'pointer', boxShadow: activeTab === t ? '0 1px 3px rgba(0,0,0,0.1)' : 'none', fontFamily: 'inherit' }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {activeTab === 'labs' && (
        <div>
          {LAB_RESULTS.map(lab => (
            <div key={lab.id} style={{ background: 'white', border: `1px solid ${lab.critical ? '#FC8181' : '#E2E8F0'}`, borderRadius: '12px', marginBottom: '10px', overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setExpandedLab(expandedLab === lab.id ? null : lab.id)}>
                <div style={{ width: '36px', height: '36px', background: lab.critical ? '#FFF5F5' : '#E6F4F1', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FlaskConical size={16} color={lab.critical ? '#C53030' : '#1E5C52'} />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748' }}>{lab.test}</span>
                    {lab.critical && <AlertTriangle size={13} color="#C53030" />}
                  </div>
                  <div style={{ fontSize: '11px', color: '#718096' }}>{lab.date} · {lab.doctor}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: '#F0FFF4', color: '#276749', fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '20px' }}>Ready</span>
                  {expandedLab === lab.id ? <ChevronUp size={16} color="#718096" /> : <ChevronDown size={16} color="#718096" />}
                </div>
              </div>

              {expandedLab === lab.id && (
                <div style={{ borderTop: '1px solid #EDF2F7', padding: '14px 16px' }}>
                  <div style={{ fontSize: '12px', color: '#4A5568', marginBottom: '12px', fontStyle: 'italic', background: '#F7FAFC', padding: '10px', borderRadius: '8px' }}>
                    <strong>Summary:</strong> {lab.result}
                  </div>
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '12px' }}>
                    <thead>
                      <tr style={{ borderBottom: '1px solid #EDF2F7' }}>
                        {['Parameter', 'Result', 'Normal range', ''].map(h => (
                          <th key={h} style={{ textAlign: 'left', padding: '6px 4px', color: '#718096', fontWeight: 600, fontSize: '11px' }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {lab.values.map((v, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid #EDF2F7' }}>
                          <td style={{ padding: '7px 4px', color: '#4A5568' }}>{v.name}</td>
                          <td style={{ padding: '7px 4px', fontWeight: 600, color: v.flag === 'high' ? '#C53030' : v.flag === 'low' ? '#D69E2E' : '#2D3748' }}>{v.value}</td>
                          <td style={{ padding: '7px 4px', color: '#A0AEC0' }}>{v.normal}</td>
                          <td style={{ padding: '7px 4px' }}>
                            {v.flag && <span style={{ fontSize: '10px', fontWeight: 700, color: v.flag === 'high' ? '#C53030' : '#D69E2E', background: v.flag === 'high' ? '#FFF5F5' : '#FFFFF0', padding: '1px 6px', borderRadius: '8px' }}>{v.flag.toUpperCase()}</span>}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  <button style={{ marginTop: '12px', background: 'none', border: 'none', color: '#1E5C52', fontSize: '12px', fontWeight: 600, cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'inherit' }} onClick={() => showToast('Report downloaded')}>
                    <Download size={13} /> Download PDF
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'prescriptions' && (
        <div>
          {PRESCRIPTIONS.map(rx => (
            <div key={rx.id} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', marginBottom: '10px', overflow: 'hidden' }}>
              <div style={{ padding: '14px 16px', display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }} onClick={() => setExpandedRx(expandedRx === rx.id ? null : rx.id)}>
                <div style={{ width: '36px', height: '36px', background: '#FAF5FF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <FileText size={16} color="#6B46C1" />
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748' }}>{rx.diagnosis}</div>
                  <div style={{ fontSize: '11px', color: '#718096' }}>{rx.date} · {rx.doctor}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: '#F0FFF4', color: '#276749', fontSize: '11px', fontWeight: 600, padding: '2px 8px', borderRadius: '20px' }}>{rx.status}</span>
                  {expandedRx === rx.id ? <ChevronUp size={16} color="#718096" /> : <ChevronDown size={16} color="#718096" />}
                </div>
              </div>

              {expandedRx === rx.id && (
                <div style={{ borderTop: '1px solid #EDF2F7', padding: '14px 16px' }}>
                  {rx.drugs.map((drug, i) => (
                    <div key={i} style={{ padding: '10px', background: '#F7FAFC', borderRadius: '8px', marginBottom: '8px' }}>
                      <div style={{ fontSize: '13px', fontWeight: 600, color: '#2D3748', marginBottom: '3px' }}>{drug.name}</div>
                      <div style={{ fontSize: '12px', color: '#4A5568' }}>{drug.instructions}</div>
                    </div>
                  ))}
                  <div style={{ fontSize: '12px', color: '#718096', fontStyle: 'italic', marginTop: '4px', marginBottom: '12px' }}>
                    <strong>Doctor's note:</strong> {rx.notes}
                  </div>
                  <button style={{ background: 'none', border: 'none', color: '#1E5C52', fontSize: '12px', fontWeight: 600, cursor: 'pointer', padding: 0, display: 'flex', alignItems: 'center', gap: '4px', fontFamily: 'inherit' }} onClick={() => showToast('Prescription PDF downloaded')}>
                    <Download size={13} /> Download
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {activeTab === 'documents' && (
        <div>
          {DOCUMENTS.map((doc, i) => (
            <div key={i} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '12px', padding: '14px 16px', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '36px', height: '36px', background: '#EBF8FF', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <FileText size={16} color="#2B6CB0" />
              </div>
              <div style={{ flex: 1, overflow: 'hidden' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#2D3748', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{doc.name}</div>
                <div style={{ fontSize: '11px', color: '#718096' }}>{doc.type} · {doc.date} · {doc.size}</div>
              </div>
              <button style={{ background: 'none', border: 'none', color: '#1E5C52', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }} onClick={() => showToast('Document downloaded')}>
                <Download size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
