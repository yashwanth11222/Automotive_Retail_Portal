import { createContext, useContext, useState } from 'react';
import { vehicles as initialVehicles, leads as initialLeads, serviceOrders as initialServiceOrders, deals as initialDeals, parts as initialParts } from '../data/mockData';

const DataContext = createContext(null);

export function DataProvider({ children }) {
  const [vehicles, setVehicles] = useState(initialVehicles);
  const [leads, setLeads] = useState(initialLeads);
  const [serviceOrders, setServiceOrders] = useState(initialServiceOrders);
  const [deals, setDeals] = useState(initialDeals);
  const [parts, setParts] = useState(initialParts);

  // --- VEHICLES CRUD ---
  const addVehicle = (vehicle) => {
    const id = `VH${String(vehicles.length + 1).padStart(3, '0')}`;
    const stock = `STK-${4830 + vehicles.length}`;
    setVehicles(prev => [{ ...vehicle, id, stock, profit: Number(vehicle.profit) || 0, days: Number(vehicle.days) || 0, msrp: Number(vehicle.msrp) || 0 }, ...prev]);
  };
  const updateVehicle = (id, updates) => setVehicles(prev => prev.map(v => v.id === id ? { ...v, ...updates } : v));
  const deleteVehicle = (id) => setVehicles(prev => prev.filter(v => v.id !== id));

  // --- LEADS CRUD ---
  const addLead = (lead) => {
    const id = `LD-${2850 + leads.length}`;
    setLeads(prev => [{ ...lead, id, score: Number(lead.score) || 60, lastContact: 'Just now' }, ...prev]);
  };
  const updateLead = (id, updates) => setLeads(prev => prev.map(l => l.id === id ? { ...l, ...updates } : l));
  const deleteLead = (id) => setLeads(prev => prev.filter(l => l.id !== id));

  // --- SERVICE ORDERS CRUD ---
  const addServiceOrder = (order) => {
    const id = `RO-${9920 + serviceOrders.length}`;
    const total = (Number(order.labor) || 0) + (Number(order.parts) || 0);
    setServiceOrders(prev => [{ ...order, id, labor: Number(order.labor) || 0, parts: Number(order.parts) || 0, total }, ...prev]);
  };
  const updateServiceOrder = (id, updates) => setServiceOrders(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  const deleteServiceOrder = (id) => setServiceOrders(prev => prev.filter(s => s.id !== id));

  // --- DEALS CRUD ---
  const addDeal = (deal) => {
    const id = `DL-${5510 + deals.length}`;
    setDeals(prev => [{ ...deal, id, gross: Number(deal.gross) || 0, fiGross: Number(deal.fiGross) || 0, fiProducts: deal.fiProducts || [] }, ...prev]);
  };
  const updateDeal = (id, updates) => setDeals(prev => prev.map(d => d.id === id ? { ...d, ...updates } : d));
  const deleteDeal = (id) => setDeals(prev => prev.filter(d => d.id !== id));

  // --- PARTS CRUD ---
  const addPart = (part) => {
    setParts(prev => [{ ...part, onHand: Number(part.onHand) || 0, reorderPoint: Number(part.reorderPoint) || 0, cost: Number(part.cost) || 0, retail: Number(part.retail) || 0 }, ...prev]);
  };
  const updatePart = (partNo, updates) => setParts(prev => prev.map(p => p.partNo === partNo ? { ...p, ...updates } : p));
  const deletePart = (partNo) => setParts(prev => prev.filter(p => p.partNo !== partNo));

  const [user, setUser] = useState(null); 
  const [theme, setTheme] = useState('dark');
  const [notifications, setNotifications] = useState([
    { id: 1, text: 'New vehicle "2024 Ford F-150" added to inventory', time: '5m ago', read: false },
    { id: 2, text: 'Lead "John Smith" reached status "Negotiation"', time: '2h ago', read: false },
    { id: 3, text: 'Service Order #9921 completed for "Jane Doe"', time: '4h ago', read: true },
  ]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  const login = (roleOrCredentials) => {
    // Handling both previous simple role login and new credential login
    if (typeof roleOrCredentials === 'string') {
      setUser({ role: roleOrCredentials });
      return true;
    }
    
    const { email, password } = roleOrCredentials;
    if (email === 'admin@nexgile.com' && password === 'admin123') {
      setUser({ role: 'admin', email });
      return true;
    }
    if (email === 'client@joyride.com' && password === 'client123') {
      setUser({ role: 'customer', email });
      return true;
    }
    return false;
  };

  const logout = () => setUser(null);

  const markAllAsRead = () => setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  const clearNotifications = () => setNotifications([]);

  return (
    <DataContext.Provider value={{
      user, login, logout,
      theme, toggleTheme,
      notifications, markAllAsRead, clearNotifications,
      vehicles, addVehicle, updateVehicle, deleteVehicle,
      leads, addLead, updateLead, deleteLead,
      serviceOrders, addServiceOrder, updateServiceOrder, deleteServiceOrder,
      deals, addDeal, updateDeal, deleteDeal,
      parts, addPart, updatePart, deletePart,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used inside DataProvider');
  return ctx;
}
