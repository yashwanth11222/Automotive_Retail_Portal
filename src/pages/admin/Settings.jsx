import { Settings as SettingsIcon, Shield, Bell, Database, Lock } from 'lucide-react';

export default function Settings() {
  return (
    <div className="page-container animate-in">
      <div className="grid-2">
        <div className="card card-fluid">
          <div className="card-header">
            <Shield size={20} className="text-primary" />
            <span className="card-title">System Security</span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
            Manage system-wide security protocols and user access levels.
          </p>
          <div className="metric-item">
            <div className="metric-label-row">
              <span>Two-Factor Authentication</span>
              <span className="badge badge-green">Enabled</span>
            </div>
          </div>
        </div>

        <div className="card card-fluid">
          <div className="card-header">
            <Bell size={20} className="text-primary" />
            <span className="card-title">Notification Logic</span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: 20 }}>
            Configure automated alerts for low inventory and hot leads.
          </p>
          <button className="btn btn-primary" style={{ width: '100%' }}>Configure Webhooks</button>
        </div>
      </div>
    </div>
  );
}


