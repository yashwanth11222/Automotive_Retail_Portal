import { Calendar, CheckCircle2, AlertTriangle } from 'lucide-react';

export default function Maintenance() {
  const schedule = [
    { task: 'Oil Change & Filter', interval: '5,000 miles', status: 'Due in 500 mi', type: 'urgent' },
    { task: 'Tire Rotation', interval: '7,500 miles', status: 'Completed', type: 'done' },
    { task: 'Brake Inspection', interval: '15,000 miles', status: 'Completed', type: 'done' },
    { task: 'Battery Health Check', interval: 'Seasonal', status: 'Scheduled', type: 'pending' },
  ];

  return (
    <div className="animate-in">
      <div className="alert-banner info" style={{ marginBottom: 24 }}>
        <Calendar size={18} />
        <span>Your next service is recommended in approximately 12 days.</span>
      </div>

      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Maintenance Checklist</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {schedule.map(s => (
              <div key={s.task} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{s.task}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Interval: {s.interval}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  {s.type === 'done' ? <CheckCircle2 size={14} color="#10b981" /> : s.type === 'urgent' ? <AlertTriangle size={14} color="#ef4444" /> : <Calendar size={14} color="#3b82f6" />}
                  <span style={{ fontSize: '0.78rem', color: s.type === 'urgent' ? '#ef4444' : s.type === 'done' ? '#10b981' : 'var(--text-secondary)' }}>{s.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Service Recommendations</div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem', lineHeight: 1.6 }}>
            Based on your vehicle's current mileage (14,250 mi), we recommend scheduling a full inspection of your cooling system and drive belts before your next long trip.
          </p>
          <button className="btn btn-primary" style={{ marginTop: 20, width: '100%' }}>Schedule Now</button>
        </div>
      </div>
    </div>
  );
}


