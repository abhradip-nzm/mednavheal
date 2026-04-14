# MedNavHeal — Hospital Management System Prototype

Full-featured HMS prototype covering all 13 flows from the MedNavHeal specification document.

## Quick start

```bash
npm install
npm start
```

Open [http://localhost:3000](http://localhost:3000)

## All 13 flows — fully implemented

| # | Flow | Path | Key screens |
|---|------|------|-------------|
| 1 | **OPD** | `/opd` | Token queue, queue display (big screen), patient registration (new/existing), drug interaction warnings, consultation with Rx builder, lab order picker, specialist referral, IPD admission trigger |
| 2 | **IPD** | `/ipd` | Admission (regular + emergency), bed map, nursing vitals (with abnormal detection), ward rounds timeline, shift handover with acknowledgement, discharge + LAMA, billing summary |
| 3 | **Emergency** | `/emergency` | Emergency case logging, ambulance dispatch & fleet view, bay status board, patient arrival logging, IPD admission trigger |
| 4 | **Teleconsultation** | `/teleconsult` | Domestic & international booking, simulated video call UI, prescription in call, FHIR export, home collection trigger, follow-up scheduling |
| 5 | **Pharmacy** | `/pharmacy` | Auto-created orders from doctor, OPD/IPD/Walk-in fulfillment, near-expiry warning on dispensing, drug substitution requests, inventory with stock bars, dispensing log, returns log |
| 6 | **Lab & Diagnostics** | `/lab` | Order receipt, in-lab token queue, home collection assignment, result upload with critical flagging, doctor acknowledgement alerts |
| 7 | **Dietary & Kitchen** | `/dietary` | Dietary plan creation, kitchen view by meal time, meal delivery log, meal refusal notifications |
| 8 | **Billing & Finance** | `/billing` | OPD fee collection, IPD running bill with line items, final bill & gate pass, international multi-currency invoicing |
| 9 | **Insurance & Claims** | `/insurance` | Pre-auth submission, claim pipeline with progress tracker, query-respond-resubmit flow, settlement recording |
| 10 | **Medical Records** | `/records` | Patient record view, prescriptions & labs history, document management, FHIR export, audit log |
| 11 | **Notifications** | `/notifications` | Role-based inbox, notification channel configuration (SMS/WhatsApp/Email/Push toggles), message templates editor |
| 12 | **Analytics** | `/analytics` | Hospital admin dashboard (revenue, bed occupancy, doctor performance, claims pipeline), investor read-only KPI view, super admin cross-hospital comparison with system health |
| 13 | **Admin & Config** | `/admin` | Staff onboarding, doctor management, fee configuration, department management, role permissions matrix, integration health, audit log |

## Role switcher

Use the role switcher at the bottom of the sidebar to switch perspectives:

| Role | Changes what you see |
|------|---------------------|
| `admin` | Full hospital admin access (default) |
| `doctor` | Clinical consultation focus |
| `nurse` | Ward nursing care view |
| `pharmacist` | Pharmacy operations |
| `lab` | Lab technician view |
| `front-desk` | Reception & queue management |
| `insurance` | Claims management |
| `emergency` | Emergency coordinator |
| `super-admin` | Cross-hospital platform admin (affects Analytics & Admin) |
| `investor` | Read-only KPI dashboard (affects Analytics) |

## Design system

Strictly follows the MedNavHeal design specification:
- **Font:** Noto Sans JP (300/400/500/700)
- **Palette:** Deep teal primary (#1E5C52), sage green, mint accents
- **Status colors:** Semantic only — success/warning/danger/info/neutral
- **Cards:** Border-only, no shadows, 12px radius, 20px/24px padding
- **Tables:** 48px row height, hover highlight, no vertical dividers
- **Buttons:** 36px height, 8px radius — primary/secondary/danger/ghost
- **Layout:** 240px sidebar, 60px header, 24px content padding

## Tech stack

- **React 18** with TypeScript
- **React Router v6** — client-side routing
- **Recharts** — Bar, Line, Area, Pie charts
- **Lucide React** — outline icons
- **Pure CSS** — no UI library, custom design system in `index.css`
- Zero external UI dependency (no Ant Design, MUI, etc.)

## Production build

```bash
npm run build
# Serves from /build — deploy to any static host (Vercel, Netlify, S3)
```
