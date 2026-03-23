import { useState, useRef, useEffect } from 'react';
import { Bell, RefreshCw, ChevronDown, Check, Trash2, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import GlobalSearch from '../ui/SearchBar';
import './TopBar.css';

export default function TopBar({ title, subtitle }) {
  const { user, notifications, markAllAsRead, clearNotifications } = useData();
  const [showNotifs, setShowNotifs] = useState(false);
  const notifRef = useRef(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setShowNotifs(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="topbar">
      <div className="topbar-left">
        <div className="topbar-live">
          <span className="live-dot"></span>
          <span>Live Ops</span>
        </div>
        <div className="topbar-page-info">
          <h1 className="topbar-title">{title}</h1>
          {subtitle && <span className="topbar-sub">{subtitle}</span>}
        </div>
      </div>

      <div className="topbar-right">
        <GlobalSearch />

        <button className="topbar-btn" title="Refresh">
          <RefreshCw size={15} />
        </button>

        <div className="notif-wrapper" ref={notifRef}>
          <button 
            className={`topbar-btn notif-btn ${showNotifs ? 'active' : ''}`} 
            onClick={() => setShowNotifs(!showNotifs)}
            title="Notifications"
          >
            <Bell size={18} />
            {unreadCount > 0 && <span className="notif-badge">{unreadCount}</span>}
          </button>

          {showNotifs && (
            <div className="notif-dropdown animate-scale-in">
              <div className="notif-header">
                <h3>Notifications</h3>
                <div className="notif-actions">
                  <button onClick={markAllAsRead} title="Mark all as read"><Check size={14} /></button>
                  <button onClick={clearNotifications} title="Clear all"><Trash2 size={14} /></button>
                </div>
              </div>
              <div className="notif-list">
                {notifications.length > 0 ? (
                  notifications.map(n => (
                    <div key={n.id} className={`notif-item ${n.read ? 'read' : 'unread'}`}>
                      <div className="notif-dot" />
                      <div className="notif-content">
                        <p>{n.text}</p>
                        <span>{n.time}</span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="notif-empty">
                    <Bell size={24} style={{ opacity: 0.2, marginBottom: 8 }} />
                    <p>No new notifications</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <div className="topbar-dealer">
          <div className="dealer-avatar">{user?.role === 'admin' ? 'AD' : 'CU'}</div>
          <div className="dealer-info">
            <span className="dealer-name">{user?.role === 'admin' ? 'Admin Portal' : 'Customer View'}</span>
            <span className="dealer-loc">Dallas HQ</span>
          </div>
          <ChevronDown size={14} style={{ color: 'var(--text-muted)' }} />
        </div>
      </div>

      <style>{`
        .notif-wrapper { position: relative; }
        .notif-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 320px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 12px;
          box-shadow: 0 10px 25px -5px rgba(0,0,0,0.4);
          z-index: 1000;
          overflow: hidden;
        }
        .notif-header {
          padding: 12px 16px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--border);
          background: rgba(255,255,255,0.02);
        }
        .notif-header h3 { font-size: 0.875rem; font-weight: 700; margin: 0; }
        .notif-actions { display: flex; gap: 8px; }
        .notif-actions button {
          background: none; border: none; color: var(--text-secondary);
          cursor: pointer; padding: 4px; border-radius: 4px; transition: all 0.2s;
        }
        .notif-actions button:hover { background: rgba(255,255,255,0.05); color: white; }
        .notif-list { max-height: 400px; overflow-y: auto; }
        .notif-item {
          padding: 12px 16px;
          display: flex;
          gap: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.03);
          transition: background 0.2s;
        }
        .notif-item:hover { background: rgba(255,255,255,0.02); }
        .notif-item.unread { background: rgba(59,130,246,0.03); }
        .notif-dot {
          width: 8px; height: 8px; border-radius: 50%; background: #3b82f6; 
          margin-top: 5px; flex-shrink: 0;
          opacity: 0;
        }
        .unread .notif-dot { opacity: 1; }
        .notif-content p { font-size: 0.8rem; margin: 0 0 4px 0; line-height: 1.4; color: var(--text-primary); }
        .notif-content span { font-size: 0.72rem; color: var(--text-muted); }
        .notif-empty { padding: 40px 20px; text-align: center; color: var(--text-muted); font-size: 0.8rem; }
        
        .topbar-btn.active { color: #3b82f6; background: rgba(59,130,246,0.1); }
      `}</style>
    </header>
  );
}


