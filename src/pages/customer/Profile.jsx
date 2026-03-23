import { User, Mail, Phone, MapPin, CreditCard } from 'lucide-react';

export default function Profile() {
  return (
    <div className="page-container animate-in">
      <div className="grid-2">
        <div className="card card-fluid">
          <div className="card-header">
            <User size={20} className="text-primary" />
            <span className="card-title">Personal Information</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Mail size={16} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.9rem' }}>client@joyride.com</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Phone size={16} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.9rem' }}>+1 (555) 012-3456</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <MapPin size={16} color="var(--text-secondary)" />
              <span style={{ fontSize: '0.9rem' }}>123 dealership Way, Automotive City</span>
            </div>
          </div>
        </div>

        <div className="card card-fluid">
          <div className="card-header">
            <CreditCard size={20} className="text-primary" />
            <span className="card-title">Account Status</span>
          </div>
          <div className="badge badge-blue" style={{ marginBottom: 12 }}>Premium Member</div>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Your account is in good standing. You have 2 active service orders and 1 pending vehicle appraisal.
          </p>
        </div>
      </div>
    </div>
  );
}


