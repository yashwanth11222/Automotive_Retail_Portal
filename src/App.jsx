import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { DataProvider, useData } from './context/DataContext';
import Sidebar from './components/layout/Sidebar';
import TopBar from './components/layout/TopBar';
import Dashboard from './pages/shared/Dashboard';
import KPIAnalytics from './pages/admin/KPIAnalytics';
import VehicleInventory from './pages/customer/VehicleInventory';
import SalesDeals from './pages/admin/SalesDeals';
import LeadManagement from './pages/admin/LeadManagement';
import ServiceWorkshop from './pages/customer/ServiceWorkshop';
import PartsInventory from './pages/customer/PartsInventory';
import ServiceHistory from './pages/customer/ServiceHistory';
import Appraisal from './pages/customer/Appraisal';
import Settings from './pages/admin/Settings';
import Profile from './pages/customer/Profile';
import Maintenance from './pages/customer/Maintenance';
import Glovebox from './pages/customer/Glovebox';
import Rewards from './pages/customer/Rewards';
import Support from './pages/customer/Support';
import Login from './pages/auth/Login';

const pageConfig = {
  '/': { title: 'Dashboard', subtitle: 'Real-time dealership overview' },
  '/kpi': { title: 'KPI Analytics', subtitle: 'Operational Efficiency · Revenue Growth · Customer Satisfaction' },
  '/inventory': { title: 'Vehicle Inventory', subtitle: 'Real-time vehicle tracking & appraisal' },
  '/sales': { title: 'Sales & Deal Processing', subtitle: 'Deal desking, F&I integration & contracting' },
  '/leads': { title: 'Lead Management', subtitle: 'Omnichannel lead capture & routing' },
  '/service': { title: 'Service & Workshop', subtitle: 'Workshop scheduling & repair orders' },
  '/parts': { title: 'Parts Inventory', subtitle: 'Real-time parts tracking & ordering' },
  '/settings': { title: 'System Settings', subtitle: 'Configuration & Access Control' },
  '/profile': { title: 'My Profile', subtitle: 'Account details & Preferences' },
  '/service-history': { title: 'Service History', subtitle: 'Past repairs & maintenance' },
  '/appraisal': { title: 'Vehicle Appraisal', subtitle: 'Get a valuation for your trade-in' },
  '/maintenance': { title: 'Maintenance Schedule', subtitle: 'Proactive vehicle care & tracking' },
  '/glovebox': { title: 'Digital Glovebox', subtitle: 'Secure vehicle document storage' },
  '/rewards': { title: 'Rewards & Offers', subtitle: 'Loyalty points & exclusive benefits' },
  '/support': { title: 'Support & Help', subtitle: 'Common questions & direct assistance' },
};

function AppLayout({ children, path, collapsed }) {
  const config = pageConfig[path] || pageConfig['/'];
  const sidebarWidth = collapsed ? '64px' : 'var(--sidebar-width)';
  
  return (
    <div className="app">
      <div className="main-content" style={{ marginLeft: sidebarWidth, transition: 'margin-left 0.3s ease' }}>
        <TopBar title={config.title} subtitle={config.subtitle} sidebarCollapsed={collapsed} />
        <div className="page-container animate-in">
          {children}
        </div>
      </div>
    </div>
  );
}

function PrivateRoute({ children, collapsed }) {
  const { user } = useData();
  const location = useLocation();

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
}

function MainRoutes({ collapsed, setCollapsed }) {
  const { user } = useData();
  const location = useLocation();

  if (!user) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  const isAdmin = user?.role === 'admin';

  return (
    <>
      <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />
      <Routes>
        <Route path="/login" element={<Navigate to="/" replace />} />
        <Route path="/" element={<AppLayout path="/" collapsed={collapsed}><Dashboard /></AppLayout>} />
        
        {/* Admin Only Routes */}
        {isAdmin && (
          <>
            <Route path="/kpi" element={<AppLayout path="/kpi" collapsed={collapsed}><KPIAnalytics /></AppLayout>} />
            <Route path="/sales" element={<AppLayout path="/sales" collapsed={collapsed}><SalesDeals /></AppLayout>} />
            <Route path="/leads" element={<AppLayout path="/leads" collapsed={collapsed}><LeadManagement /></AppLayout>} />
            <Route path="/settings" element={<AppLayout path="/settings" collapsed={collapsed}><Settings /></AppLayout>} />
          </>
        )}

        {/* Common/Customer Routes */}
        <Route path="/inventory" element={<AppLayout path="/inventory" collapsed={collapsed}><VehicleInventory /></AppLayout>} />
        <Route path="/parts" element={<AppLayout path="/parts" collapsed={collapsed}><PartsInventory /></AppLayout>} />
        <Route path="/service" element={<AppLayout path="/service" collapsed={collapsed}><ServiceWorkshop /></AppLayout>} />
        <Route path="/profile" element={<AppLayout path="/profile" collapsed={collapsed}><Profile /></AppLayout>} />
        <Route path="/service-history" element={<AppLayout path="/service-history" collapsed={collapsed}><ServiceHistory /></AppLayout>} />
        <Route path="/appraisal" element={<AppLayout path="/appraisal" collapsed={collapsed}><Appraisal /></AppLayout>} />
        <Route path="/maintenance" element={<AppLayout path="/maintenance" collapsed={collapsed}><Maintenance /></AppLayout>} />
        <Route path="/glovebox" element={<AppLayout path="/glovebox" collapsed={collapsed}><Glovebox /></AppLayout>} />
        <Route path="/rewards" element={<AppLayout path="/rewards" collapsed={collapsed}><Rewards /></AppLayout>} />
        <Route path="/support" element={<AppLayout path="/support" collapsed={collapsed}><Support /></AppLayout>} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <DataProvider>
      <AppWrapper collapsed={collapsed} setCollapsed={setCollapsed} />
    </DataProvider>
  );
}

function AppWrapper({ collapsed, setCollapsed }) {
  const { theme } = useData();
  
  return (
    <div className={theme === 'light' ? 'light-theme' : ''}>
      <BrowserRouter>
        <MainRoutes collapsed={collapsed} setCollapsed={setCollapsed} />
      </BrowserRouter>
    </div>
  );
}
