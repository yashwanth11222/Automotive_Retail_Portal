import { FileSearch, Calculator, ShieldCheck } from 'lucide-react';

export default function Appraisal() {
  return (
    <div className="page-container animate-in">
      <div className="grid-2">
        <div className="card">
          <div className="card-header">
            <Calculator size={20} className="text-primary" />
            <span className="card-title">New Appraisal Request</span>
          </div>
          <p style={{ margin: '16px 0', fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
            Thinking of trading in? Get a professional valuation of your current vehicle in minutes.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <input placeholder="Year, Make, Model" />
            <input placeholder="Current Odometer (Miles)" />
            <button className="btn btn-primary">Submit for Valuation</button>
          </div>
        </div>

        <div className="card">
          <div className="card-header">
            <ShieldCheck size={20} className="text-primary" />
            <span className="card-title">Active Valuations</span>
          </div>
          <div style={{ padding: '20px', textAlign: 'center', background: 'var(--bg-secondary)', borderRadius: 12, marginTop: 12 }}>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>No active appraisals found.</p>
          </div>
        </div>
      </div>
    </div>
  );
}


