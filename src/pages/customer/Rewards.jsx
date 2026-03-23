import { Gift, Zap, Star, ArrowRight } from 'lucide-react';

export default function Rewards() {
  const offers = [
    { title: 'Free Seasonal Inspection', desc: 'Summer ready check-up on the house.', points: '0' },
    { title: '20% Off Brake Service', desc: 'Valid for all pad and rotor replacements.', points: '500' },
    { title: 'Complimentary Detail', desc: 'Premium interior and exterior wash.', points: '1200' },
  ];

  return (
    <div className="animate-in">
      <div className="grid-4" style={{ marginBottom: 24 }}>
        <div className="card" style={{ padding: 20, gridColumn: 'span 2' }}>
          <div className="kpi-label">Available Points</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 8 }}>
            <div style={{ fontSize: '2.4rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: 'var(--accent-primary)' }}>1,450</div>
            <div style={{ padding: '4px 10px', background: 'rgba(59,130,246,0.1)', color: '#3b82f6', borderRadius: 20, fontSize: '0.75rem', fontWeight: 700 }}>Platinum Member</div>
          </div>
          <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: 8 }}>You're 550 points away from a <strong>Diamond Upgrade</strong> and exclusive roadside perks.</p>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div className="kpi-label">Lifetime Savings</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#10b981', marginTop: 8 }}>$425.00</div>
          <div className="kpi-sub">Total rewards redeemed</div>
        </div>
        <div className="card" style={{ padding: 20 }}>
          <div className="kpi-label">Active Perks</div>
          <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#f59e0b', marginTop: 8 }}>2</div>
          <div className="kpi-sub">Ready to use</div>
        </div>
      </div>

      <div className="card">
        <div className="card-title" style={{ marginBottom: 20 }}>Exclusive Offers</div>
        <div className="grid-2" style={{ gap: 16 }}>
          {offers.map(o => (
            <div key={o.title} className="offer-card" style={{ 
              padding: 20, 
              borderRadius: 12, 
              background: 'rgba(255,255,255,0.02)', 
              border: '1px solid var(--border)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
              transition: 'all 0.2s ease'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <div style={{ width: 40, height: 40, borderRadius: 10, background: 'rgba(245,158,11,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#f59e0b' }}>
                  <Gift size={20} />
                </div>
                {o.points !== '0' && <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>{o.points} PTS</span>}
              </div>
              <div>
                <div style={{ fontWeight: 700, fontSize: '1rem', marginBottom: 4 }}>{o.title}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{o.desc}</div>
              </div>
              <button className="btn btn-primary btn-sm" style={{ alignSelf: 'flex-start' }}>Redeem <ArrowRight size={12} /></button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


