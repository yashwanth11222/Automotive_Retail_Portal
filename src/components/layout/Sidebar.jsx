import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useData } from '../../context/DataContext';
import {
  LayoutDashboard, Car, Users, FileText, Wrench, Package,
  TrendingUp, ChevronRight, BadgeDollarSign, Zap, PanelLeftOpen, PanelLeftClose, LogOut, History,
  Gift, Calendar, BookOpen, HelpCircle
} from 'lucide-react';
import './Sidebar.css';

const navItems = [
  {
    section: 'Overview',
    items: [
      { path: '/', label: 'Dashboard', icon: LayoutDashboard, roles: ['admin', 'customer'] },
      { path: '/kpi', label: 'Analytics & KPIs', icon: TrendingUp, roles: ['admin'] },
    ]
  },
  {
    section: 'Inventory',
    items: [
      { path: '/inventory', label: 'Vehicle Fleet', icon: Car, roles: ['admin', 'customer'] },
      { path: '/parts', label: 'Parts & Catalog', icon: Package, roles: ['admin', 'customer'] },
    ]
  },
  {
    section: 'Sales & CRM',
    items: [
      { path: '/sales', label: 'Deal Desk', icon: BadgeDollarSign, roles: ['admin'] },
      { path: '/leads', label: 'Lead Management', icon: Users, roles: ['admin'] },
    ]
  },
  {
    section: 'Service Center',
    items: [
      { path: '/service', label: 'Service Hub', icon: Wrench, roles: ['admin', 'customer'] },
      { path: '/service-history', label: 'Service History', icon: History, roles: ['customer'] },
    ]
  },
  {
    section: 'Ownership',
    items: [
      { path: '/appraisal', label: 'Vehicle Appraisal', icon: FileText, roles: ['customer'] },
      { path: '/maintenance', label: 'Maintenance Schedule', icon: Calendar, roles: ['customer'] },
      { path: '/glovebox', label: 'Digital Glovebox', icon: BookOpen, roles: ['customer'] },
      { path: '/profile', label: 'My Profile', icon: Users, roles: ['customer'] },
    ]
  },
  {
    section: 'Benefits',
    items: [
      { path: '/rewards', label: 'Rewards & Offers', icon: Gift, roles: ['customer'] },
    ]
  },
  {
    section: 'System',
    items: [
      { path: '/settings', label: 'Settings', icon: Zap, roles: ['admin'] },
      { path: '/support', label: 'Support & Help', icon: HelpCircle, roles: ['customer'] },
    ]
  }
];

export default function Sidebar({ collapsed, setCollapsed }) {
  const { user, logout } = useData();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const filteredNav = navItems.map(group => ({
    ...group,
    items: group.items.filter(item => item.roles.includes(user?.role))
  })).filter(group => group.items.length > 0);

  return (
    <>
      {collapsed && (
        <button
          className="sidebar-float-toggle"
          onClick={() => setCollapsed(false)}
          title="Open sidebar"
        >
          <PanelLeftOpen size={18} />
        </button>
      )}

      <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-icon">
            <Zap size={18} />
          </div>
          {!collapsed && (
            <div className="logo-text">
              <span className="logo-brand">Nexgile</span>
              <span className="logo-sub">Automotive DMS</span>
            </div>
          )}
          <button
            className="collapse-btn"
            onClick={() => setCollapsed(!collapsed)}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
          </button>
        </div>

        <nav className="sidebar-nav" style={{ paddingTop: 8 }}>
          {filteredNav.map((group) => (
            <div key={group.section} className="nav-group">
              {!collapsed && <div className="nav-group-label">{group.section}</div>}
              {group.items.map(({ path, label, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  end={path === '/'}
                  className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
                  title={collapsed ? label : undefined}
                >
                  <Icon size={18} />
                  {!collapsed && <span>{label}</span>}
                  {!collapsed && <ChevronRight size={14} className="nav-arrow" />}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        <div className="sidebar-footer">
          <div className="user-avatar-block" style={{ marginBottom: collapsed ? 0 : 12 }}>
            <div className="avatar" style={{ 
              background: user?.role === 'admin' ? 'linear-gradient(135deg,#3b82f6,#6366f1)' : 'linear-gradient(135deg,#10b981,#059669)', 
              color: 'white' 
            }}>
              {user?.role === 'admin' ? 'AD' : 'CU'}
            </div>
            {!collapsed && (
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{user?.role === 'admin' ? 'Administrator' : 'Customer Account'}</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>
                  {user?.role === 'admin' ? 'All Access' : 'Limited Access'}
                </div>
              </div>
            )}
          </div>
          {!collapsed && (
            <button className="logout-btn" onClick={handleLogout}>
              <LogOut size={14} />
              <span>Logout</span>
            </button>
          )}
        </div>
      </aside>

      <style>{`
        .logout-btn {
          width: 100%;
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: rgba(239, 68, 68, 0.08);
          border: 1px solid rgba(239, 68, 68, 0.15);
          border-radius: 8px;
          color: #ef4444;
          font-size: 0.8rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          margin-top: 8px;
        }
        .logout-btn:hover {
          background: #ef4444;
          color: white;
        }
      `}</style>
    </>
  );
}

