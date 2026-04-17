import React, { useState, useEffect, useRef } from 'react';
import {
  Camera, Scan, Smartphone, Zap, Clock, CheckCircle, ArrowRight,
  MessageSquare, MapPin, Bell, CreditCard, FlaskConical, BedDouble,
  Navigation, Package, AlertTriangle, TrendingUp, Calendar, Shield,
  Play, RotateCcw, ChevronRight, Wifi, Battery,
} from 'lucide-react';

/* ─── Types ─────────────────────────────────────────────── */
type DemoState = 'idle' | 'running' | 'done';

/* ─── Journey flow nodes ─────────────────────────────────── */
const JOURNEY_NODES = [
  { label: 'Pre-arrival', sub: 'WhatsApp check-in', color: '#6B46C1', icon: MessageSquare },
  { label: 'Registration', sub: 'OCR · Aadhaar API', color: '#1E5C52', icon: Camera },
  { label: 'OPD Queue', sub: 'Token · Vitals capture', color: '#2B6CB0', icon: Smartphone },
  { label: 'Consultation', sub: 'AI-assisted Rx', color: '#C05621', icon: Zap },
  { label: 'Pharmacy / Lab', sub: 'Auto-trigger · Pre-pay', color: '#276749', icon: Package },
  { label: 'Discharge', sub: 'Pre-processed · Gate pass', color: '#C53030', icon: CheckCircle },
];

/* ─── Reusable Step indicator ────────────────────────────── */
function DemoSteps({ steps, activeStep }: { steps: { icon: React.ElementType; text: string; sub?: string }[]; activeStep: number }) {
  return (
    <div style={{ marginTop: '14px' }}>
      {steps.map((step, i) => {
        const done = i < activeStep;
        const current = i === activeStep - 1 && activeStep > 0;
        return (
          <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', marginBottom: '10px', opacity: i < activeStep || activeStep === steps.length ? 1 : 0.35, transition: 'opacity 0.4s' }}>
            <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: done ? '#1E5C52' : current ? '#E6F4F1' : '#F7FAFC', border: `2px solid ${done ? '#1E5C52' : current ? '#1E5C52' : '#E2E8F0'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s' }}>
              {done ? <CheckCircle size={14} color="white" /> : <step.icon size={12} color={current ? '#1E5C52' : '#A0AEC0'} />}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: '13px', fontWeight: done ? 600 : 500, color: done ? '#2D3748' : '#4A5568' }}>{step.text}</div>
              {step.sub && <div style={{ fontSize: '11px', color: '#718096', marginTop: '1px' }}>{step.sub}</div>}
            </div>
            {done && <CheckCircle size={14} color="#38A169" />}
          </div>
        );
      })}
    </div>
  );
}

/* ─── Demo card shell ─────────────────────────────────────── */
function DemoCard({ sectionNum, title, tagline, color, icon: Icon, children }: { sectionNum: string; title: string; tagline: string; color: string; icon: React.ElementType; children?: React.ReactNode }) {
  return (
    <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', overflow: 'hidden' }}>
      <div style={{ padding: '16px 18px', borderBottom: '1px solid #EDF2F7', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
        <div style={{ width: '40px', height: '40px', background: `${color}15`, borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <Icon size={20} color={color} />
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
            <span style={{ fontSize: '10px', fontWeight: 700, background: `${color}20`, color, padding: '2px 8px', borderRadius: '10px', letterSpacing: '0.5px' }}>{sectionNum}</span>
          </div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: '#1A202C' }}>{title}</div>
          <div style={{ fontSize: '12px', color: '#718096', marginTop: '2px' }}>{tagline}</div>
        </div>
      </div>
      <div style={{ padding: '16px 18px' }}>{children}</div>
    </div>
  );
}

/* ─── 3.1.1 OCR Registration Demo ───────────────────────── */
function RegistrationDemo() {
  const [phase, setPhase] = useState<'idle' | 'scanning' | 'done'>('idle');
  const [fields, setFields] = useState({ name: '', dob: '', gender: '', address: '', phone: '' });
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const clearTimers = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; };

  const runDemo = () => {
    setPhase('scanning'); setFields({ name: '', dob: '', gender: '', address: '', phone: '' });
    const push = (fn: () => void, ms: number) => { timerRef.current.push(setTimeout(fn, ms)); };
    push(() => setFields(f => ({ ...f, name: 'Priya Mehta' })), 1800);
    push(() => setFields(f => ({ ...f, dob: '1997-06-18' })), 2400);
    push(() => setFields(f => ({ ...f, gender: 'Female' })), 2900);
    push(() => setFields(f => ({ ...f, phone: '9765432109' })), 3400);
    push(() => setFields(f => ({ ...f, address: '14B Lotus Society, Andheri West, Mumbai' })), 3900);
    push(() => setPhase('done'), 4400);
  };

  const reset = () => { clearTimers(); setPhase('idle'); setFields({ name: '', dob: '', gender: '', address: '', phone: '' }); };
  useEffect(() => () => clearTimers(), []);

  const feats = ['OCR-based Aadhaar / PAN / Passport scan', 'Aadhaar API demographic fetch (with consent)', 'Returning patient recognition by phone / ID'];

  return (
    <DemoCard sectionNum="3.1.1" title="Instant & Paperless Registration" tagline="Zero manual typing. Verified records from day one." color="#1E5C52" icon={Camera}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {feats.map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4A5568' }}>
            <CheckCircle size={12} color="#38A169" />{f}
          </div>
        ))}
      </div>

      {/* Scanner UI */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', alignItems: 'start' }}>
        <div style={{ background: '#1A202C', borderRadius: '10px', padding: '14px', minHeight: '120px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
          {phase === 'idle' && <div style={{ textAlign: 'center', color: 'rgba(255,255,255,0.5)', fontSize: '12px' }}><Camera size={28} style={{ margin: '0 auto 6px', display: 'block', opacity: 0.4 }} />Camera ready</div>}
          {phase === 'scanning' && (
            <>
              <div style={{ width: '80px', height: '60px', border: '2px solid #48BB78', borderRadius: '4px', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, transparent, #48BB78, transparent)', animation: 'scanLine 1s linear infinite', top: '30%' }} />
              </div>
              <div style={{ marginTop: '8px', fontSize: '11px', color: '#48BB78', fontWeight: 600 }}>Scanning ID...</div>
              <div style={{ marginTop: '4px', fontSize: '10px', color: 'rgba(255,255,255,0.4)' }}>OCR engine active</div>
            </>
          )}
          {phase === 'done' && (
            <div style={{ textAlign: 'center' }}>
              <CheckCircle size={28} color="#48BB78" style={{ margin: '0 auto 6px', display: 'block' }} />
              <div style={{ fontSize: '11px', color: '#48BB78', fontWeight: 700 }}>ID Detected</div>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>Aadhaar verified</div>
              <div style={{ marginTop: '6px', background: '#48BB7820', border: '1px solid #48BB7840', borderRadius: '4px', padding: '3px 8px', fontSize: '10px', color: '#48BB78' }}>XXXX XXXX 4521</div>
            </div>
          )}
        </div>

        <div>
          {[{ label: 'Name', val: fields.name, placeholder: 'Patient name' }, { label: 'Date of birth', val: fields.dob, placeholder: '—' }, { label: 'Gender', val: fields.gender, placeholder: '—' }, { label: 'Phone', val: fields.phone, placeholder: '—' }, { label: 'Address', val: fields.address, placeholder: '—' }].map(f => (
            <div key={f.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', borderBottom: '1px solid #EDF2F7', fontSize: '12px' }}>
              <span style={{ color: '#718096', flexShrink: 0, width: '80px' }}>{f.label}</span>
              <span style={{ fontWeight: 600, color: f.val ? '#1E5C52' : '#CBD5E0', fontSize: f.val ? '12px' : '11px', textAlign: 'right', transition: 'all 0.3s' }}>{f.val || f.placeholder}</span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {phase === 'idle' && <button onClick={runDemo} style={{ flex: 1, background: '#1E5C52', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={13} /> Demo: Scan Aadhaar card</button>}
        {phase === 'scanning' && <div style={{ flex: 1, background: '#F7FAFC', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#1E5C52', textAlign: 'center', fontWeight: 600 }}>Processing OCR...</div>}
        {phase === 'done' && (
          <>
            <div style={{ flex: 1, background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#276749', textAlign: 'center', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={13} /> Form auto-filled · Aadhaar verified</div>
            <button onClick={reset} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><RotateCcw size={13} color="#718096" /></button>
          </>
        )}
      </div>
    </DemoCard>
  );
}

/* ─── 3.1.2 Smart OPD Queue Demo ─────────────────────────── */
function OPDQueueDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const STEPS = [
    { icon: CheckCircle, text: 'Patient registered by front desk', sub: 'Aadhaar verified · Self-pay' },
    { icon: Smartphone, text: 'Token M007 issued to mobile app', sub: 'Live queue position & wait time visible' },
    { icon: Bell, text: 'Notification: "5 patients ahead • Est. 22 min"', sub: 'Patient relaxing at café — not crowding reception' },
    { icon: Zap, text: 'Nurse captures vitals pre-consultation', sub: 'BP 118/76 · Temp 98.4°F · SpO₂ 99% — live on doctor screen' },
    { icon: Bell, text: 'Notification: "You are next — proceed to Room 3"', sub: 'Doctor already has vitals on screen' },
  ];

  const run = () => {
    setRunning(true); setStep(0);
    STEPS.forEach((_, i) => { timerRef.current.push(setTimeout(() => setStep(i + 1), (i + 1) * 1200)); });
    timerRef.current.push(setTimeout(() => setRunning(false), STEPS.length * 1200 + 200));
  };
  const reset = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; setStep(0); setRunning(false); };
  useEffect(() => () => timerRef.current.forEach(clearTimeout), []);

  return (
    <DemoCard sectionNum="3.1.2" title="Smart OPD Queue" tagline="Patients wait anywhere they want — not in a crowded room." color="#2B6CB0" icon={Smartphone}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {['Mobile queue token with live ETA', 'Digital display boards per doctor', 'Nurse pre-captures vitals before consult'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4A5568' }}><CheckCircle size={12} color="#38A169" />{f}</div>
        ))}
      </div>

      {/* Phone mockup showing token */}
      <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '14px', alignItems: 'start' }}>
        <div style={{ background: '#1A202C', borderRadius: '20px', padding: '12px 10px', aspectRatio: '9/16', display: 'flex', flexDirection: 'column' }}>
          <div style={{ background: '#2D3748', borderRadius: '10px', padding: '10px', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', marginBottom: '6px' }}>Your OPD Token</div>
            <div style={{ fontSize: '32px', fontWeight: 800, color: '#48BB78', fontFamily: 'monospace' }}>M007</div>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.6)', marginBottom: '8px' }}>Dr. Anil Kapoor</div>
            <div style={{ background: '#48BB7815', border: '1px solid #48BB7840', borderRadius: '6px', padding: '4px 8px', fontSize: '10px', color: '#48BB78', fontWeight: 600, width: '100%', textAlign: 'center' }}>
              {step >= 2 ? (step >= 4 ? '🔔 You are next!' : '3 ahead · ~14 min') : step >= 1 ? '5 ahead · ~22 min' : '— Waiting —'}
            </div>
            {step >= 4 && (
              <div style={{ marginTop: '6px', background: '#E53E3E', borderRadius: '6px', padding: '4px 8px', fontSize: '9px', color: 'white', fontWeight: 700, width: '100%', textAlign: 'center', animation: 'pulse 1s infinite' }}>
                Proceed to Room 3 →
              </div>
            )}
            {step >= 3 && (
              <div style={{ marginTop: '6px', background: '#1E5C5215', border: '1px solid #1E5C5240', borderRadius: '4px', padding: '4px 6px', fontSize: '9px', color: '#9AE6B4', width: '100%' }}>
                ✓ Vitals captured by nurse
              </div>
            )}
          </div>
        </div>

        <DemoSteps steps={STEPS} activeStep={step} />
      </div>

      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {!running && step === 0 && <button onClick={run} style={{ flex: 1, background: '#2B6CB0', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={13} /> Demo: Smart queue flow</button>}
        {running && <div style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#2B6CB0', fontWeight: 600, padding: '9px' }}>Simulating smart queue...</div>}
        {!running && step > 0 && (
          <>
            <div style={{ flex: 1, background: '#EBF8FF', border: '1px solid #90CDF4', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#2B6CB0', textAlign: 'center', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={13} /> Patient walked in · No wait</div>
            <button onClick={reset} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><RotateCcw size={13} color="#718096" /></button>
          </>
        )}
      </div>
    </DemoCard>
  );
}

/* ─── 3.1.3 Auto-Pharmacy Demo ───────────────────────────── */
function PharmacyDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const STEPS = [
    { icon: CheckCircle, text: 'Doctor finalises prescription (RX-2026-044)', sub: 'Paracetamol 500mg × 3 · Cetirizine 10mg × 1 · ORS × 3' },
    { icon: Zap, text: 'Order auto-pushed to pharmacy system', sub: 'Pharmacist begins packing — patient still in consultation' },
    { icon: CreditCard, text: 'Bill ₹680 sent to patient\'s mobile app', sub: 'Patient reviews itemised bill instantly' },
    { icon: Smartphone, text: 'Patient pays online via UPI', sub: 'Payment confirmed in 8 seconds' },
    { icon: Package, text: 'Medication pack labelled & sealed', sub: 'Ready for collection in ~4 minutes' },
    { icon: Bell, text: 'Push notification: "Your medicines are ready"', sub: 'Patient walks directly to collection — zero queue' },
  ];

  const run = () => {
    setRunning(true); setStep(0);
    STEPS.forEach((_, i) => { timerRef.current.push(setTimeout(() => setStep(i + 1), (i + 1) * 1100)); });
    timerRef.current.push(setTimeout(() => setRunning(false), STEPS.length * 1100 + 200));
  };
  const reset = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; setStep(0); setRunning(false); };
  useEffect(() => () => timerRef.current.forEach(clearTimeout), []);

  return (
    <DemoCard sectionNum="3.1.3" title="Smart Prescription & Pharmacy" tagline="Medicines ready before the patient leaves the doctor's room." color="#276749" icon={Package}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {['Real-time stock check as doctor types drug name', 'Auto-triggered pharmacy order on Rx save', 'Pre-payment via mobile · Collect without queuing'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4A5568' }}><CheckCircle size={12} color="#38A169" />{f}</div>
        ))}
      </div>
      <DemoSteps steps={STEPS} activeStep={step} />
      {step >= STEPS.length && (
        <div style={{ background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: '8px', padding: '10px 12px', marginTop: '10px', fontSize: '12px', color: '#276749', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Zap size={14} /> Total time from Rx to collection: <strong>~8 minutes</strong> — zero counter wait
        </div>
      )}
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {!running && step === 0 && <button onClick={run} style={{ flex: 1, background: '#276749', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={13} /> Demo: Full pharmacy automation</button>}
        {running && <div style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#276749', fontWeight: 600, padding: '9px' }}>Running automation flow...</div>}
        {!running && step > 0 && (
          <>
            <div style={{ flex: 1, background: '#F0FFF4', border: '1px solid #9AE6B4', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#276749', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={13} /> Patient never queued at pharmacy</div>
            <button onClick={reset} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><RotateCcw size={13} color="#718096" /></button>
          </>
        )}
      </div>
    </DemoCard>
  );
}

/* ─── 3.1.4 Smart Lab Flow Demo ──────────────────────────── */
function LabDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const [eta, setEta] = useState(4.2);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const STEPS = [
    { icon: FlaskConical, text: 'Doctor orders CBC + HbA1c in consultation', sub: 'Lab order auto-created — LB-2026-089' },
    { icon: Smartphone, text: 'Queue token L004 issued to patient\'s mobile', sub: 'No separate lab registration required' },
    { icon: CreditCard, text: 'Lab bill ₹850 sent to mobile — patient pays', sub: 'Pre-payment complete before reaching lab counter' },
    { icon: Zap, text: 'Lab technician starts sample processing', sub: 'Sample collected at lab counter in 3 minutes' },
    { icon: Bell, text: 'Results uploaded — doctor & patient notified instantly', sub: 'Patient never needs to visit hospital for report' },
  ];

  const run = () => {
    setRunning(true); setStep(0);
    STEPS.forEach((_, i) => { timerRef.current.push(setTimeout(() => setStep(i + 1), (i + 1) * 1100)); });
    timerRef.current.push(setTimeout(() => setRunning(false), STEPS.length * 1100 + 200));
    // GPS countdown simulation
    let countdown = 4.2;
    const gpsTimer = setInterval(() => { countdown -= 0.3; setEta(Math.max(0.1, parseFloat(countdown.toFixed(1)))); if (countdown <= 0.1) clearInterval(gpsTimer); }, 600);
    timerRef.current.push(gpsTimer as unknown as NodeJS.Timeout);
  };
  const reset = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; setStep(0); setRunning(false); setEta(4.2); };
  useEffect(() => () => timerRef.current.forEach(clearTimeout), []);

  return (
    <DemoCard sectionNum="3.1.4" title="Smart Lab Flow" tagline="Faster results, fewer trips, zero billing queues." color="#C05621" icon={FlaskConical}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {['Auto-triggered lab orders from consultation', 'Home collection with real-time GPS tracking', 'Digital result delivery — no physical report needed'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4A5568' }}><CheckCircle size={12} color="#38A169" />{f}</div>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
        <div>
          <DemoSteps steps={STEPS} activeStep={step} />
        </div>
        <div>
          {/* GPS tracker */}
          <div style={{ background: '#1A202C', borderRadius: '10px', padding: '12px', height: '160px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
            <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.5)', fontWeight: 600, letterSpacing: '0.5px', textTransform: 'uppercase' }}>Home Collection GPS</div>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
              <div style={{ width: '70px', height: '70px', borderRadius: '50%', background: 'rgba(72,187,120,0.1)', border: '1px dashed rgba(72,187,120,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'rgba(72,187,120,0.2)', border: '1px dashed rgba(72,187,120,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <MapPin size={16} color="#48BB78" />
                </div>
                {running && <div style={{ position: 'absolute', width: '10px', height: '10px', borderRadius: '50%', background: '#E53E3E', top: `${20 - eta * 3}%`, right: `${20 - eta * 2}%`, transition: 'all 0.6s', boxShadow: '0 0 6px rgba(229,62,62,0.6)' }}>
                  <Navigation size={8} color="white" style={{ margin: '1px' }} />
                </div>}
              </div>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.06)', borderRadius: '6px', padding: '6px 8px' }}>
              <div style={{ fontSize: '10px', color: 'rgba(255,255,255,0.4)', marginBottom: '2px' }}>Rajan Verma (Lab Tech)</div>
              <div style={{ fontSize: '13px', fontWeight: 700, color: running || step > 0 ? '#48BB78' : 'rgba(255,255,255,0.3)' }}>
                {step === 0 && !running ? '—' : `${eta} km away · ETA ~${Math.ceil(eta * 4)} min`}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {!running && step === 0 && <button onClick={run} style={{ flex: 1, background: '#C05621', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={13} /> Demo: End-to-end lab flow</button>}
        {running && <div style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#C05621', fontWeight: 600, padding: '9px' }}>Simulating lab automation...</div>}
        {!running && step > 0 && (
          <>
            <div style={{ flex: 1, background: '#FFFAF0', border: '1px solid #F6AD55', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#C05621', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={13} /> Results delivered digitally · No revisit needed</div>
            <button onClick={reset} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><RotateCcw size={13} color="#718096" /></button>
          </>
        )}
      </div>
    </DemoCard>
  );
}

/* ─── 3.1.5 Smart IPD / Discharge Demo ──────────────────── */
function IPDDemo() {
  const [step, setStep] = useState(0);
  const [running, setRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const DISCHARGE_STEPS = [
    { icon: CheckCircle, text: 'Doctor approves discharge for Rahul Sharma', sub: 'Rm 402 · Cardiac diet · 5-day stay' },
    { icon: Zap, text: 'Discharge summary auto-drafted by system', sub: 'Filled from ward round notes & treatment history' },
    { icon: CreditCard, text: 'Final bill compiled (₹42,800) with insurance claim', sub: 'Patient sees itemised bill on mobile' },
    { icon: Shield, text: 'Insurance claim auto-submitted to Star Health', sub: 'TPA notified · Pre-auth settlement triggered' },
    { icon: CheckCircle, text: 'Gate pass generated digitally', sub: 'Wristband scan at exit confirms discharge' },
    { icon: Bell, text: 'Family notified: "Gate pass ready — Rm 402"', sub: 'Family arrives, no waiting at discharge counter' },
  ];

  const run = () => {
    setRunning(true); setStep(0);
    DISCHARGE_STEPS.forEach((_, i) => { timerRef.current.push(setTimeout(() => setStep(i + 1), (i + 1) * 1000)); });
    timerRef.current.push(setTimeout(() => setRunning(false), DISCHARGE_STEPS.length * 1000 + 200));
  };
  const reset = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; setStep(0); setRunning(false); };
  useEffect(() => () => timerRef.current.forEach(clearTimeout), []);

  return (
    <DemoCard sectionNum="3.1.5" title="Smart IPD — Admission to Discharge" tagline="Real-time beds. Pre-processed discharge. Zero billing delays." color="#C53030" icon={BedDouble}>
      <div style={{ display: 'flex', gap: '12px', marginBottom: '14px', flexWrap: 'wrap' }}>
        {['Real-time bed availability across all wards', 'Discharge pre-processed while patient is in ward', 'Family notified when gate pass is ready'].map((f, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#4A5568' }}><CheckCircle size={12} color="#38A169" />{f}</div>
        ))}
      </div>
      <DemoSteps steps={DISCHARGE_STEPS} activeStep={step} />
      {step >= DISCHARGE_STEPS.length && (
        <div style={{ background: '#FFF5F5', border: '1px solid #FC8181', borderRadius: '8px', padding: '10px 12px', marginTop: '10px', fontSize: '12px', color: '#C53030', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Zap size={14} /> Discharge processed in <strong>8 minutes</strong> — Bed vacant · Family at door
        </div>
      )}
      <div style={{ display: 'flex', gap: '8px', marginTop: '12px' }}>
        {!running && step === 0 && <button onClick={run} style={{ flex: 1, background: '#C53030', color: 'white', border: 'none', borderRadius: '8px', padding: '9px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={13} /> Demo: Smart discharge flow</button>}
        {running && <div style={{ flex: 1, textAlign: 'center', fontSize: '12px', color: '#C53030', fontWeight: 600, padding: '9px' }}>Processing discharge...</div>}
        {!running && step > 0 && (
          <>
            <div style={{ flex: 1, background: '#FFF5F5', border: '1px solid #FC8181', borderRadius: '8px', padding: '9px', fontSize: '12px', color: '#C53030', fontWeight: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}><CheckCircle size={13} /> Discharge complete · Bed available immediately</div>
            <button onClick={reset} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '9px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}><RotateCcw size={13} color="#718096" /></button>
          </>
        )}
      </div>
    </DemoCard>
  );
}

/* ─── 3.1.6 Additional Smart Features ───────────────────── */
function AdditionalDemo() {
  const [triageStep, setTriageStep] = useState(0);
  const [triageRunning, setTriageRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout[]>([]);

  const TRIAGE_STEPS = [
    { icon: AlertTriangle, text: 'Call received: 45-year-old, chest pain, diaphoresis', sub: 'Ambulance AMB-01 dispatched · ETA 7 min' },
    { icon: Bell, text: 'Pre-arrival alert → Dr. Kapoor + Duty Nurse', sub: 'Possible STEMI · ECG lead wires ready alert sent' },
    { icon: Zap, text: 'Emergency Bay 2 prepared · Crash cart verified', sub: 'Team assembled before patient arrives' },
    { icon: CheckCircle, text: 'Patient arrives — team fully prepared', sub: 'Saves critical minutes in MI treatment window' },
  ];

  const runTriage = () => {
    setTriageRunning(true); setTriageStep(0);
    TRIAGE_STEPS.forEach((_, i) => { timerRef.current.push(setTimeout(() => setTriageStep(i + 1), (i + 1) * 1100)); });
    timerRef.current.push(setTimeout(() => setTriageRunning(false), TRIAGE_STEPS.length * 1100 + 200));
  };
  const resetTriage = () => { timerRef.current.forEach(clearTimeout); timerRef.current = []; setTriageStep(0); setTriageRunning(false); };
  useEffect(() => () => timerRef.current.forEach(clearTimeout), []);

  const EXTRAS = [
    { icon: MessageSquare, color: '#25D366', title: 'WhatsApp Check-in', desc: 'Send appointment ID on WhatsApp → token pre-assigned → vitals form pre-loaded. Zero delay on arrival.' },
    { icon: TrendingUp, color: '#2B6CB0', title: 'Predictive Scheduling', desc: 'AI analyses OPD patterns to suggest optimal slots — distributing patient load, reducing peak-hour crowding.' },
    { icon: Calendar, color: '#6B46C1', title: 'Automated Reminder Escalation', desc: '24h + 1h reminders. If cancelled, vacant slot auto-offered to waitlisted patients. Doctor schedule stays full.' },
    { icon: Shield, color: '#C05621', title: 'Digital Consent Forms', desc: 'Pre-admission consent sent to mobile before arrival. Signed digitally at home — eliminates paper delays.' },
    { icon: Wifi, color: '#1E5C52', title: 'Teleconsultation-first Model', desc: 'Routine follow-ups via video — reducing footfall for patients who don\'t need to be physically present.' },
  ];

  return (
    <DemoCard sectionNum="3.1.6" title="Additional Smart Techniques" tagline="Recommended by NextZen Minds — beyond standard HMS." color="#6B46C1" icon={Zap}>
      {/* Smart Triage */}
      <div style={{ background: '#FFF5F5', border: '1px solid #FC8181', borderRadius: '10px', padding: '12px', marginBottom: '14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
          <AlertTriangle size={14} color="#C53030" />
          <span style={{ fontSize: '13px', fontWeight: 700, color: '#C53030' }}>Smart Emergency Triage</span>
        </div>
        <DemoSteps steps={TRIAGE_STEPS} activeStep={triageStep} />
        <div style={{ marginTop: '10px' }}>
          {!triageRunning && triageStep === 0 && <button onClick={runTriage} style={{ background: '#C53030', color: 'white', border: 'none', borderRadius: '8px', padding: '8px 14px', fontSize: '12px', fontWeight: 600, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', fontFamily: 'inherit' }}><Play size={12} /> Demo: Smart triage flow</button>}
          {triageRunning && <div style={{ fontSize: '12px', color: '#C53030', fontWeight: 600 }}>Simulating emergency response...</div>}
          {!triageRunning && triageStep > 0 && (
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ flex: 1, fontSize: '12px', color: '#C53030', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}><CheckCircle size={13} /> Team ready before patient arrives — time saved: ~6 min</div>
              <button onClick={resetTriage} style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '8px', padding: '6px 10px', cursor: 'pointer' }}><RotateCcw size={12} color="#718096" /></button>
            </div>
          )}
        </div>
      </div>

      {/* Grid of additional features */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
        {EXTRAS.map((feat, i) => (
          <div key={i} style={{ background: '#F7FAFC', border: '1px solid #E2E8F0', borderRadius: '10px', padding: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <div style={{ width: '28px', height: '28px', background: `${feat.color}15`, borderRadius: '7px', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <feat.icon size={14} color={feat.color} />
              </div>
              <span style={{ fontSize: '12px', fontWeight: 700, color: '#2D3748' }}>{feat.title}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#718096', lineHeight: 1.5 }}>{feat.desc}</div>
          </div>
        ))}
      </div>
    </DemoCard>
  );
}

/* ─── Main Page ───────────────────────────────────────────── */
export default function SmartShowcase() {
  return (
    <div>
      {/* Page header */}
      <div style={{ marginBottom: '28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
          <div style={{ background: 'linear-gradient(135deg, #1E5C52, #2D8073)', borderRadius: '10px', padding: '8px', display: 'flex' }}>
            <Zap size={20} color="white" />
          </div>
          <div>
            <h1 className="page-title" style={{ marginBottom: 0 }}>Smart Patient Journey</h1>
            <p className="page-subtitle" style={{ marginBottom: 0 }}>MedNavHeal's vision: Fast, frictionless, and intelligent — from arrival to discharge</p>
          </div>
        </div>
      </div>

      {/* Journey flow strip */}
      <div style={{ background: 'white', border: '1px solid #E2E8F0', borderRadius: '16px', padding: '20px 24px', marginBottom: '24px', overflowX: 'auto' }}>
        <div style={{ fontSize: '11px', fontWeight: 700, color: '#718096', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '16px' }}>Smart Patient Journey — End to End</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0', minWidth: 'max-content' }}>
          {JOURNEY_NODES.map((node, i) => (
            <React.Fragment key={i}>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', minWidth: '110px' }}>
                <div style={{ width: '48px', height: '48px', background: `${node.color}15`, border: `2px solid ${node.color}40`, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <node.icon size={20} color={node.color} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: 700, color: '#2D3748' }}>{node.label}</div>
                  <div style={{ fontSize: '10px', color: '#718096', marginTop: '2px' }}>{node.sub}</div>
                </div>
              </div>
              {i < JOURNEY_NODES.length - 1 && (
                <div style={{ display: 'flex', alignItems: 'center', paddingBottom: '24px', margin: '0 4px', flexShrink: 0 }}>
                  <div style={{ width: '20px', height: '2px', background: `linear-gradient(90deg, ${JOURNEY_NODES[i].color}, ${JOURNEY_NODES[i + 1].color})` }} />
                  <ChevronRight size={14} color="#CBD5E0" />
                </div>
              )}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* Scan animation CSS */}
      <style>{`
        @keyframes scanLine { 0% { top: 0; } 100% { top: 100%; } }
        @keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
      `}</style>

      {/* Feature demo cards grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
        <RegistrationDemo />
        <OPDQueueDemo />
        <PharmacyDemo />
        <LabDemo />
        <IPDDemo />
        <AdditionalDemo />
      </div>

      {/* Bottom tagline */}
      <div style={{ background: 'linear-gradient(135deg, #1E5C52, #2D8073)', borderRadius: '16px', padding: '24px', marginTop: '24px', color: 'white', textAlign: 'center' }}>
        <div style={{ fontSize: '18px', fontWeight: 700, marginBottom: '8px' }}>MedNavHeal's Smart Hospital Vision</div>
        <div style={{ fontSize: '14px', opacity: 0.85, maxWidth: '600px', margin: '0 auto', lineHeight: 1.6 }}>
          From the moment a patient books an appointment to the moment they walk out with their gate pass — every interaction is digital, automated, and intelligent. MedNavHeal is not just an HMS — it is the operating system for the modern hospital.
        </div>
        <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', marginTop: '16px' }}>
          {[['15+', 'Smart automations'], ['0', 'Paper forms'], ['~80%', 'Wait time reduction'], ['100%', 'Digital delivery']].map(([val, label]) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '22px', fontWeight: 800 }}>{val}</div>
              <div style={{ fontSize: '11px', opacity: 0.7 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
