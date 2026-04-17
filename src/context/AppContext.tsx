import React, { createContext, useContext, useState, ReactNode } from 'react';
import { NOTIFICATIONS, OPD_QUEUE, PHARMACY_INVENTORY, LAB_ORDERS, INSURANCE_CLAIMS, DIETARY_PLANS, EMERGENCY_CASES } from '../data/mockData';

export const CREDENTIALS = [
  { role: 'admin',       username: 'admin',       password: 'Admin@123',  display: 'Hospital Admin',        name: 'Admin',              dept: 'Administration' },
  { role: 'doctor',      username: 'doctor',      password: 'Doctor@123', display: 'Doctor',                name: 'Dr. Meera Iyer',     dept: 'General Medicine' },
  { role: 'nurse',       username: 'nurse',       password: 'Nurse@123',  display: 'Nurse',                 name: 'Sister Anjali Patel',dept: 'General Ward A' },
  { role: 'pharmacist',  username: 'pharmacist',  password: 'Pharma@123', display: 'Pharmacist',            name: 'Sachin Nair',        dept: 'Pharmacy' },
  { role: 'lab',         username: 'labtech',     password: 'Lab@123',    display: 'Lab Technician',        name: 'Rajan Verma',        dept: 'Pathology' },
  { role: 'front-desk',  username: 'frontdesk',   password: 'Desk@123',   display: 'Front Desk',            name: 'Poornima Rao',       dept: 'Reception' },
  { role: 'insurance',   username: 'insurance',   password: 'Insure@123', display: 'Insurance Executive',   name: 'Ajay Sharma',        dept: 'Finance' },
  { role: 'emergency',   username: 'emergency',   password: 'Emerg@123',  display: 'Emergency Coordinator', name: 'Emergency Team',     dept: 'Emergency Dept.' },
  { role: 'super-admin', username: 'superadmin',  password: 'Super@123',  display: 'Super Admin',           name: 'Super Admin',        dept: 'Platform' },
  { role: 'investor',    username: 'investor',    password: 'Invest@123', display: 'Investor',              name: 'Investor',           dept: 'Investor Relations' },
  { role: 'patient',     username: 'patient',     password: 'Patient@123',display: 'Patient',               name: 'Priya Mehta',        dept: 'Patient Portal' },
];

interface AppContextType {
  isLoggedIn: boolean;
  login: (username: string, password: string) => boolean;
  logout: () => void;
  currentRole: string;
  setCurrentRole: (r: string) => void;
  notifications: any[];
  markNotificationRead: (id: string) => void;
  opdQueue: any[];
  setOpdQueue: React.Dispatch<React.SetStateAction<any[]>>;
  inventory: any[];
  setInventory: React.Dispatch<React.SetStateAction<any[]>>;
  labOrders: any[];
  setLabOrders: React.Dispatch<React.SetStateAction<any[]>>;
  claims: any[];
  setClaims: React.Dispatch<React.SetStateAction<any[]>>;
  dietaryPlans: any[];
  setDietaryPlans: React.Dispatch<React.SetStateAction<any[]>>;
  emergencyCases: any[];
  setEmergencyCases: React.Dispatch<React.SetStateAction<any[]>>;
  toast: string | null;
  showToast: (msg: string) => void;
}

const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider = ({ children }: { children?: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentRole, setCurrentRole] = useState('admin');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [opdQueue, setOpdQueue] = useState(OPD_QUEUE);
  const [inventory, setInventory] = useState(PHARMACY_INVENTORY);
  const [labOrders, setLabOrders] = useState(LAB_ORDERS);
  const [claims, setClaims] = useState(INSURANCE_CLAIMS);
  const [dietaryPlans, setDietaryPlans] = useState(DIETARY_PLANS);
  const [emergencyCases, setEmergencyCases] = useState(EMERGENCY_CASES);
  const [toast, setToast] = useState<string | null>(null);

  const login = (username: string, password: string): boolean => {
    const cred = CREDENTIALS.find(c => c.username === username && c.password === password);
    if (cred) {
      setCurrentRole(cred.role);
      setIsLoggedIn(true);
      return true;
    }
    return false;
  };

  const logout = () => setIsLoggedIn(false);

  const markNotificationRead = (id: string) => {
    setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{
      isLoggedIn, login, logout,
      currentRole, setCurrentRole,
      notifications, markNotificationRead,
      opdQueue, setOpdQueue,
      inventory, setInventory,
      labOrders, setLabOrders,
      claims, setClaims,
      dietaryPlans, setDietaryPlans,
      emergencyCases, setEmergencyCases,
      toast, showToast,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
