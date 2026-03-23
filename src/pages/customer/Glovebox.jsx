import { BookOpen, FileText, ShieldCheck, Download } from 'lucide-react';

export default function Glovebox() {
  const documents = [
    { name: 'Vehicle Registration', type: 'Legal', date: '2023-05-12' },
    { name: 'Insurance Policy', type: 'Legal', date: '2024-01-01' },
    { name: 'Owner\'s Manual (PDF)', type: 'Guide', date: '2024-03-21' },
    { name: 'Extended Warranty Contract', type: 'Contract', date: '2023-05-15' },
  ];

  return (
    <div className="animate-in">
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Stored Documents</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {documents.map(doc => (
              <div key={doc.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 10, border: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(59,130,246,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6' }}>
                    <FileText size={18} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{doc.name}</div>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{doc.type} • Uploaded {doc.date}</div>
                  </div>
                </div>
                <button className="btn btn-secondary btn-sm" title="Download"><Download size={14} /></button>
              </div>
            ))}
          </div>
          <button className="btn btn-primary" style={{ marginTop: 20, width: '100%' }}>Upload New Document</button>
        </div>

        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Protection & Warranty</div>
          <div style={{ padding: 16, background: 'rgba(16,185,129,0.05)', borderRadius: 10, border: '1px solid rgba(16,185,129,0.2)', marginBottom: 16 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#10b981', marginBottom: 8 }}>
              <ShieldCheck size={18} />
              <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Comprehensive Coverage Active</span>
            </div>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', margin: 0 }}>
              Your bumper-to-bumper warranty is active until <strong>May 2027</strong> or <strong>60,000 miles</strong>.
            </p>
          </div>
          <div className="divider" />
          <div className="metric-item">
            <div className="metric-label" style={{ marginBottom: 6, fontSize: '0.8rem' }}>Warranty Progress</div>
            <div className="bar-track">
              <div className="bar-fill green" style={{ width: '45%' }}></div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', marginTop: 4, color: 'var(--text-muted)' }}>
              <span>12,450 mi used</span>
              <span>47,550 mi remaining</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


