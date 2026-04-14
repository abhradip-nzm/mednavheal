import React, { createContext, useContext, useState, ReactNode } from 'react';
import { NOTIFICATIONS, OPD_QUEUE, PHARMACY_INVENTORY, LAB_ORDERS, INSURANCE_CLAIMS, DIETARY_PLANS, EMERGENCY_CASES } from '../data/mockData';

interface AppContextType {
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
  const [currentRole, setCurrentRole] = useState('admin');
  const [notifications, setNotifications] = useState(NOTIFICATIONS);
  const [opdQueue, setOpdQueue] = useState(OPD_QUEUE);
  const [inventory, setInventory] = useState(PHARMACY_INVENTORY);
  const [labOrders, setLabOrders] = useState(LAB_ORDERS);
  const [claims, setClaims] = useState(INSURANCE_CLAIMS);
  const [dietaryPlans, setDietaryPlans] = useState(DIETARY_PLANS);
  const [emergencyCases, setEmergencyCases] = useState(EMERGENCY_CASES);
  const [toast, setToast] = useState<string | null>(null);

  const markNotificationRead = (id: string) => {
    setNotifications(n => n.map(x => x.id === id ? { ...x, read: true } : x));
  };

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3000);
  };

  return (
    <AppContext.Provider value={{
      currentRole, setCurrentRole,
      notifications, markNotificationRead,
      opdQueue, setOpdQueue,
      inventory, setInventory,
      labOrders, setLabOrders,
      claims, setClaims,
      dietaryPlans, setDietaryPlans,
      emergencyCases, setEmergencyCases,
      toast, showToast
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
