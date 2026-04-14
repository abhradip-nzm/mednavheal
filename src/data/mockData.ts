export const PATIENTS = [
  { id: 'P001', name: 'Rahul Sharma', age: 34, gender: 'Male', phone: '9876543210', dob: '1990-03-15', blood: 'B+', address: 'Sector 12, Noida', insurance: true, insurer: 'Star Health', policyNo: 'SH2023001' },
  { id: 'P002', name: 'Priya Mehta', age: 28, gender: 'Female', phone: '9765432109', dob: '1996-07-22', blood: 'A+', address: 'Connaught Place, Delhi', insurance: false, insurer: '', policyNo: '' },
  { id: 'P003', name: 'Arjun Patel', age: 55, gender: 'Male', phone: '9654321098', dob: '1969-11-08', blood: 'O+', address: 'Andheri West, Mumbai', insurance: true, insurer: 'HDFC ERGO', policyNo: 'HE2022045' },
  { id: 'P004', name: 'Sunita Rao', age: 42, gender: 'Female', phone: '9543210987', dob: '1982-05-30', blood: 'AB-', address: 'Koramangala, Bangalore', insurance: false, insurer: '', policyNo: '' },
  { id: 'P005', name: 'Mohammed Irfan', age: 19, gender: 'Male', phone: '9432109876', dob: '2005-09-14', blood: 'A-', address: 'Banjara Hills, Hyderabad', insurance: true, insurer: 'New India', policyNo: 'NI2024012' },
  { id: 'P006', name: 'Lakshmi Nair', age: 67, gender: 'Female', phone: '9321098765', dob: '1957-12-01', blood: 'B-', address: 'Ernakulam, Kochi', insurance: true, insurer: 'LIC Health', policyNo: 'LC2021099' },
];

export const DOCTORS = [
  { id: 'D001', name: 'Dr. Anil Kapoor', specialty: 'Cardiology', dept: 'Cardiology', schedule: 'Mon-Fri 09:00-13:00', fee: 800, queue: 4, avgTime: 15, status: 'available' },
  { id: 'D002', name: 'Dr. Meera Iyer', specialty: 'General Medicine', dept: 'General Medicine', schedule: 'Mon-Sat 08:00-14:00', fee: 500, queue: 7, avgTime: 12, status: 'available' },
  { id: 'D003', name: 'Dr. Sanjeev Kumar', specialty: 'Orthopedics', dept: 'Orthopedics', schedule: 'Tue-Sat 10:00-14:00', fee: 700, queue: 2, avgTime: 20, status: 'available' },
  { id: 'D004', name: 'Dr. Pooja Singh', specialty: 'Pediatrics', dept: 'Pediatrics', schedule: 'Mon-Fri 09:00-17:00', fee: 600, queue: 5, avgTime: 10, status: 'busy' },
  { id: 'D005', name: 'Dr. Ravi Shankar', specialty: 'Neurology', dept: 'Neurology', schedule: 'Mon-Wed-Fri 10:00-13:00', fee: 1200, queue: 3, avgTime: 25, status: 'available' },
  { id: 'D006', name: 'Dr. Fatima Khan', specialty: 'Gynecology', dept: 'Gynecology', schedule: 'Mon-Sat 08:00-13:00', fee: 700, queue: 6, avgTime: 15, status: 'break' },
];

export const BEDS = [
  { id: 'B101', ward: 'General Ward A', room: '101', type: 'General', status: 'occupied', patient: 'Arjun Patel', since: '2026-04-10' },
  { id: 'B102', ward: 'General Ward A', room: '102', type: 'General', status: 'vacant', patient: '', since: '' },
  { id: 'B103', ward: 'General Ward A', room: '103', type: 'General', status: 'occupied', patient: 'Lakshmi Nair', since: '2026-04-12' },
  { id: 'B201', ward: 'Private Ward B', room: '201', type: 'Private', status: 'occupied', patient: 'Mohammed Irfan', since: '2026-04-13' },
  { id: 'B202', ward: 'Private Ward B', room: '202', type: 'Private', status: 'vacant', patient: '', since: '' },
  { id: 'B301', ward: 'ICU', room: '301', type: 'ICU', status: 'occupied', patient: 'Sunita Rao', since: '2026-04-11' },
  { id: 'B302', ward: 'ICU', room: '302', type: 'ICU', status: 'reserved', patient: '', since: '' },
  { id: 'B401', ward: 'Semi-Private C', room: '401', type: 'Semi-Private', status: 'vacant', patient: '', since: '' },
  { id: 'B402', ward: 'Semi-Private C', room: '402', type: 'Semi-Private', status: 'occupied', patient: 'Rahul Sharma', since: '2026-04-09' },
];

export const PRESCRIPTIONS = [
  { id: 'RX001', patientId: 'P001', doctor: 'Dr. Meera Iyer', date: '2026-04-14', diagnosis: 'Hypertension', drugs: [{ name: 'Amlodipine', dose: '5mg', freq: 'Once daily', days: 30, notes: 'Take in the morning' }, { name: 'Losartan', dose: '50mg', freq: 'Once daily', days: 30, notes: 'Take with food' }], status: 'dispensed' },
  { id: 'RX002', patientId: 'P002', doctor: 'Dr. Anil Kapoor', date: '2026-04-14', diagnosis: 'Viral fever', drugs: [{ name: 'Paracetamol', dose: '500mg', freq: 'Thrice daily', days: 5, notes: 'After meals' }, { name: 'Cetirizine', dose: '10mg', freq: 'Once at night', days: 5, notes: '' }], status: 'pending' },
  { id: 'RX003', patientId: 'P003', doctor: 'Dr. Sanjeev Kumar', date: '2026-04-13', diagnosis: 'Knee arthritis', drugs: [{ name: 'Diclofenac', dose: '50mg', freq: 'Twice daily', days: 14, notes: 'After food strictly' }], status: 'dispensed' },
];

export const LAB_ORDERS = [
  { id: 'LB001', patientId: 'P001', doctor: 'Dr. Meera Iyer', date: '2026-04-14', tests: ['CBC', 'Lipid Profile', 'Blood Sugar Fasting'], type: 'in-lab', status: 'pending', priority: 'normal' },
  { id: 'LB002', patientId: 'P003', doctor: 'Dr. Anil Kapoor', date: '2026-04-14', tests: ['ECG', 'Echo', 'Troponin I'], type: 'in-lab', status: 'completed', priority: 'urgent', result: 'Mild ST elevation in lead II' },
  { id: 'LB003', patientId: 'P005', doctor: 'Dr. Pooja Singh', date: '2026-04-13', tests: ['Widal Test', 'Typhoid IgM'], type: 'home-collection', status: 'sample-collected', priority: 'normal' },
  { id: 'LB004', patientId: 'P002', doctor: 'Dr. Ravi Shankar', date: '2026-04-14', tests: ['MRI Brain', 'EEG'], type: 'in-lab', status: 'pending', priority: 'normal' },
];

export const PHARMACY_INVENTORY = [
  { id: 'MED001', name: 'Amlodipine 5mg', category: 'Antihypertensive', stock: 450, unit: 'Tablets', reorderAt: 100, expiry: '2027-06', batchNo: 'B2024001', cost: 2.5 },
  { id: 'MED002', name: 'Paracetamol 500mg', category: 'Analgesic', stock: 1200, unit: 'Tablets', reorderAt: 300, expiry: '2027-12', batchNo: 'B2024015', cost: 1.0 },
  { id: 'MED003', name: 'Metformin 500mg', category: 'Antidiabetic', stock: 78, unit: 'Tablets', reorderAt: 100, expiry: '2026-08', batchNo: 'B2023044', cost: 3.2 },
  { id: 'MED004', name: 'Losartan 50mg', category: 'Antihypertensive', stock: 320, unit: 'Tablets', reorderAt: 80, expiry: '2027-03', batchNo: 'B2024008', cost: 4.1 },
  { id: 'MED005', name: 'Azithromycin 500mg', category: 'Antibiotic', stock: 12, unit: 'Tablets', reorderAt: 50, expiry: '2026-06', batchNo: 'B2023090', cost: 18.0 },
  { id: 'MED006', name: 'Insulin Glargine', category: 'Antidiabetic', stock: 24, unit: 'Vials', reorderAt: 10, expiry: '2026-07', batchNo: 'B2023099', cost: 450.0 },
  { id: 'MED007', name: 'Omeprazole 20mg', category: 'PPI', stock: 600, unit: 'Capsules', reorderAt: 150, expiry: '2028-01', batchNo: 'B2025002', cost: 2.8 },
];

export const INSURANCE_CLAIMS = [
  { id: 'IC001', patientId: 'P001', patient: 'Rahul Sharma', insurer: 'Star Health', policyNo: 'SH2023001', admission: '2026-04-09', type: 'IPD', diagnosis: 'Acute MI', preAuth: 'approved', claimAmt: 85000, status: 'submitted', submittedOn: '2026-04-13' },
  { id: 'IC002', patientId: 'P003', patient: 'Arjun Patel', insurer: 'HDFC ERGO', policyNo: 'HE2022045', admission: '2026-04-10', type: 'IPD', diagnosis: 'Knee replacement', preAuth: 'pending', claimAmt: 120000, status: 'pre-auth-pending', submittedOn: '' },
  { id: 'IC003', patientId: 'P006', patient: 'Lakshmi Nair', insurer: 'LIC Health', policyNo: 'LC2021099', admission: '2026-04-12', type: 'IPD', diagnosis: 'COPD exacerbation', preAuth: 'approved', claimAmt: 45000, status: 'query-raised', submittedOn: '2026-04-13' },
  { id: 'IC004', patientId: 'P005', patient: 'Mohammed Irfan', insurer: 'New India', policyNo: 'NI2024012', admission: '2026-04-13', type: 'IPD', diagnosis: 'Typhoid fever', preAuth: 'approved', claimAmt: 32000, status: 'approved', submittedOn: '2026-04-13' },
];

export const NOTIFICATIONS = [
  { id: 'N001', type: 'urgent', title: 'Critical lab result', body: 'Troponin I critically elevated for Arjun Patel — ECG shows ST elevation', time: '2 min ago', read: false },
  { id: 'N002', type: 'warning', title: 'Low stock alert', body: 'Azithromycin 500mg stock below reorder threshold (12 units remaining)', time: '15 min ago', read: false },
  { id: 'N003', type: 'info', title: 'New IPD admission', body: 'Mohammed Irfan admitted to Private Ward B, Room 201', time: '1 hr ago', read: false },
  { id: 'N004', type: 'success', title: 'Insurance pre-auth approved', body: 'HDFC ERGO approved pre-auth for Mohammed Irfan — ₹1,20,000', time: '2 hr ago', read: true },
  { id: 'N005', type: 'info', title: 'Teleconsult booked', body: 'Sarah Johnson (International) booked video consultation with Dr. Anil Kapoor for Apr 15', time: '3 hr ago', read: true },
  { id: 'N006', type: 'warning', title: 'Near-expiry drug', body: 'Insulin Glargine batch B2023099 expiring in July 2026 — 24 vials remaining', time: '4 hr ago', read: true },
];

export const EMERGENCY_CASES = [
  { id: 'EM001', patient: 'Unknown Male ~40yrs', source: 'ambulance', location: 'NH-8, near Toll Plaza', nature: 'Road accident, head trauma', severity: 'critical', logged: '14:23', eta: '5 min', ambulance: 'AMB-01', status: 'incoming', crew: 'Ramesh Kumar' },
  { id: 'EM002', patient: 'Deepa Verma', source: 'app', location: 'A-14 Vasant Vihar', nature: 'Chest pain, radiating to left arm', severity: 'high', logged: '13:45', eta: 'arrived', ambulance: 'AMB-03', status: 'in-treatment', crew: 'Suresh Pillai' },
];

export const TELECONSULTS = [
  { id: 'TC001', patient: 'Ananya Roy', country: 'India', doctor: 'Dr. Ravi Shankar', specialty: 'Neurology', date: '2026-04-14', time: '15:00', fee: 1200, status: 'upcoming', type: 'domestic' },
  { id: 'TC002', patient: 'Sarah Johnson', country: 'USA', doctor: 'Dr. Anil Kapoor', specialty: 'Cardiology', date: '2026-04-15', time: '10:00', fee: 50, currency: 'USD', status: 'upcoming', type: 'international' },
  { id: 'TC003', patient: 'Vikram Nair', country: 'India', doctor: 'Dr. Meera Iyer', specialty: 'General Medicine', date: '2026-04-13', time: '11:00', fee: 500, status: 'completed', type: 'domestic' },
];

export const DIETARY_PLANS = [
  { id: 'DP001', patientId: 'P003', patient: 'Arjun Patel', ward: 'General Ward A, Rm 101', type: 'Diabetic + Low Sodium', allergies: 'Peanuts', restrictions: 'No sugar, low salt', doctor: 'Dr. Sanjeev Kumar', meals: { breakfast: '08:00', lunch: '13:00', snack: '16:00', dinner: '19:00' }, status: 'active' },
  { id: 'DP002', patientId: 'P006', patient: 'Lakshmi Nair', ward: 'General Ward A, Rm 103', type: 'Liquid diet', allergies: 'None', restrictions: 'Liquid only, no solids', doctor: 'Dr. Meera Iyer', meals: { breakfast: '08:00', lunch: '13:00', snack: '16:00', dinner: '19:00' }, status: 'active' },
  { id: 'DP003', patientId: 'P005', patient: 'Mohammed Irfan', ward: 'Private Ward B, Rm 201', type: 'High protein', allergies: 'None', restrictions: 'Halal only', doctor: 'Dr. Pooja Singh', meals: { breakfast: '08:00', lunch: '13:00', snack: '16:00', dinner: '19:00' }, status: 'active' },
];

export const OPD_QUEUE = [
  { token: 'A001', patient: 'Priya Mehta', status: 'current', doctor: 'Dr. Meera Iyer', waitTime: 0 },
  { token: 'A002', patient: 'Rajesh Kumar', status: 'waiting', doctor: 'Dr. Meera Iyer', waitTime: 12 },
  { token: 'A003', patient: 'Anita Sharma', status: 'waiting', doctor: 'Dr. Meera Iyer', waitTime: 24 },
  { token: 'B001', patient: 'Suresh Patel', status: 'current', doctor: 'Dr. Anil Kapoor', waitTime: 0 },
  { token: 'B002', patient: 'Kavita Joshi', status: 'waiting', doctor: 'Dr. Anil Kapoor', waitTime: 15 },
  { token: 'C001', patient: 'Mohan Das', status: 'waiting', doctor: 'Dr. Sanjeev Kumar', waitTime: 8 },
];

export const STAFF = [
  { id: 'S001', name: 'Sister Anjali Patel', role: 'Nurse', dept: 'General Ward A', shift: 'Morning 07:00-15:00', status: 'active', phone: '9871234560' },
  { id: 'S002', name: 'Sister Rekha Singh', role: 'Nurse', dept: 'ICU', shift: 'Morning 07:00-15:00', status: 'active', phone: '9761234560' },
  { id: 'S003', name: 'Rajan Verma', role: 'Lab Technician', dept: 'Pathology', shift: 'Morning 08:00-16:00', status: 'active', phone: '9651234560' },
  { id: 'S004', name: 'Sachin Nair', role: 'Pharmacist', dept: 'Pharmacy', shift: 'Morning 08:00-20:00', status: 'active', phone: '9541234560' },
  { id: 'S005', name: 'Poornima Rao', role: 'Front Desk', dept: 'Reception', shift: 'Morning 07:00-15:00', status: 'active', phone: '9431234560' },
  { id: 'S006', name: 'Ajay Sharma', role: 'Insurance Executive', dept: 'Finance', shift: 'Morning 09:00-17:00', status: 'active', phone: '9321234560' },
];
