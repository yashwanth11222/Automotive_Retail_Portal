import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend
} from 'recharts';
import { TrendingUp, DollarSign, Star, CheckCircle, Target, ArrowUpRight, Clock } from 'lucide-react';
import { kpiMetrics, chartColors } from '../../data/mockData';

const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

const efficiencyData = months.map((m, i) => ({ month: m, automation: kpiMetrics.operationalEfficiency.monthlyTrend[i] }));
const revenueData = months.map((m, i) => ({ month: m, revenue: kpiMetrics.revenueGrowth.monthlyTrend[i], target: 3.0 }));
const satisfactionData = months.map((m, i) => ({ month: m, csi: kpiMetrics.customerSatisfaction.monthlyTrend[i] }));

const radarData = [
  { metric: 'Efficiency', value: 73, fullMark: 100 },
  { metric: 'F&I Penetration', value: 68, fullMark: 100 },
  { metric: 'CSI Score', value: 94, fullMark: 100 },
  { metric: 'Lead Conversion', value: 61, fullMark: 100 },
  { metric: 'Service Retention', value: 79, fullMark: 100 },
  { metric: 'Digital Adoption', value: 61, fullMark: 100 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: '0.8rem' }}>
      <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>{p.name}: {p.value}</div>
      ))}
    </div>
  );
};

function KPISection({ title, icon: Icon, color, children }) {
  return (
    <div className="card" style={{ borderTop: `3px solid ${color}` }}>
      <div className="card-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 36, height: 36, background: `${color}18`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', color }}>
            <Icon size={18} />
          </div>
          <span className="card-title" style={{ fontSize: '1.05rem' }}>{title}</span>
        </div>
      </div>
      {children}
    </div>
  );
}

export default function KPIAnalytics() {
  const { operationalEfficiency: oe, revenueGrowth: rg, customerSatisfaction: cs } = kpiMetrics;

  return (
    <div>
      {/* Header stat row */}
      <div className="grid-3" style={{ marginBottom: 28 }}>
        {[
          { label: 'Operational Efficiency', value: `${oe.manualEntryReduction}%`, sub: 'Manual entry reduction', color: chartColors.blue, icon: TrendingUp, change: '+15% vs baseline', up: true },
          { label: 'F&I Revenue Penetration', value: `${rg.fiPenetration}%`, sub: `Target: ${rg.fiPenetrationTarget}%`, color: chartColors.gold, icon: DollarSign, change: '+8% vs Q3', up: true },
          { label: 'Customer Satisfaction', value: `${cs.csiScore}%`, sub: `NPS Score: ${cs.npsScore}`, color: chartColors.green, icon: Star, change: '+3.4 pts MoM', up: true },
        ].map(s => (
          <div key={s.label} className="card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <div style={{ width: 56, height: 56, background: `${s.color}18`, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color, flexShrink: 0 }}>
              <s.icon size={24} />
            </div>
            <div style={{ flex: 1 }}>
              <div className="kpi-label">{s.label}</div>
              <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Rajdhani, sans-serif', color: s.color }}>{s.value}</div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{s.sub}</div>
              <div className="kpi-change up" style={{ marginTop: 6 }}><ArrowUpRight size={11} />{s.change}</div>
            </div>
          </div>
        ))}
      </div>

      {/* --- KPI 1: Operational Efficiency --- */}
      <KPISection title="Operational Efficiency" icon={TrendingUp} color={chartColors.blue} >
        <div className="grid-2" style={{ gap: 24 }}>
          {/* metrics */}
          <div>
            <div className="section-title">Key Metrics</div>
            {[
              { name: 'Manual Data Entry Reduction', val: `${oe.manualEntryReduction}%`, pct: oe.manualEntryReduction, color: 'blue' },
              { name: 'Process Automation Rate', val: `${oe.automationRate}%`, pct: oe.automationRate, color: 'blue' },
              { name: 'Data Accuracy Score', val: `${oe.dataAccuracy}%`, pct: oe.dataAccuracy, color: 'blue' },
              { name: 'Cycle Time Improvement', val: `${oe.cycleTimeImprovement}%`, pct: oe.cycleTimeImprovement, color: 'blue' },
            ].map(m => (
              <div key={m.name} className="metric-item" style={{ marginBottom: 12 }}>
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className={`bar-fill ${m.color}`} style={{ width: `${m.pct}%` }}></div></div>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0' }}>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Rajdhani, sans-serif', color: chartColors.blue }}>{oe.transactionSpeed}s</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Avg Transaction Time</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Rajdhani, sans-serif', color: '#10b981' }}>{oe.transactionSpeedTarget}s</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Target</div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Rajdhani, sans-serif', color: '#f59e0b' }}>{oe.cycleTimeImprovement}%</div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Time Saved</div>
              </div>
            </div>
          </div>
          {/* Chart */}
          <div>
            <div className="section-title">Automation Rate Trend</div>
            <ResponsiveContainer width="100%" height={220}>
              <AreaChart data={efficiencyData} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
                <defs>
                  <linearGradient id="effGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={chartColors.blue} stopOpacity={0.3} />
                    <stop offset="100%" stopColor={chartColors.blue} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[50, 90]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="automation" name="Automation %" stroke={chartColors.blue} strokeWidth={2.5} fill="url(#effGrad)" dot={{ fill: chartColors.blue, r: 3 }} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </KPISection>

      <div style={{ height: 20 }} />

      {/* --- KPI 2: Revenue Growth --- */}
      <KPISection title="Revenue Growth" icon={DollarSign} color={chartColors.gold}>
        <div className="grid-2" style={{ gap: 24 }}>
          <div>
            <div className="section-title">Revenue Metrics</div>
            {[
              { name: 'F&I Penetration', val: `${rg.fiPenetration}%`, pct: (rg.fiPenetration / rg.fiPenetrationTarget) * 100, color: 'gold' },
              { name: 'Sales Conversion Rate', val: `${rg.salesConversion}%`, pct: (rg.salesConversion / rg.salesConversionTarget) * 100, color: 'gold' },
              { name: 'Units Sold MTD', val: `${rg.unitsSoldMTD}`, pct: (rg.unitsSoldMTD / 75) * 100, color: 'gold' },
            ].map(m => (
              <div key={m.name} className="metric-item" style={{ marginBottom: 12 }}>
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className={`bar-fill ${m.color}`} style={{ width: `${Math.min(m.pct, 100)}%` }}></div></div>
              </div>
            ))}
            <div className="divider" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { label: 'Total Revenue MTD', val: `$${(rg.totalRevenueMTD / 1000000).toFixed(2)}M`, color: '#f59e0b' },
                { label: 'Gross Profit MTD', val: `$${(rg.grossProfitMTD / 1000).toFixed(0)}K`, color: '#10b981' },
                { label: 'F&I Product Revenue', val: `$${(rg.fiProductRevenue / 1000).toFixed(0)}K`, color: '#6366f1' },
              ].map(r => (
                <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: 6 }}>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{r.label}</span>
                  <span style={{ fontSize: '0.95rem', fontWeight: 700, fontFamily: 'Rajdhani,sans-serif', color: r.color }}>{r.val}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <div className="section-title">Revenue vs Target ($M)</div>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={revenueData} margin={{ top: 5, right: 10, bottom: 0, left: -20 }} barGap={4}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[1.5, 3.5]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="revenue" name="Revenue" fill={chartColors.gold} radius={[4,4,0,0]} />
                <Bar dataKey="target" name="Target" fill="rgba(255,255,255,0.08)" radius={[4,4,0,0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </KPISection>

      <div style={{ height: 20 }} />

      {/* --- KPI 3: Customer Satisfaction --- */}
      <KPISection title="Customer Satisfaction" icon={Star} color={chartColors.green}>
        <div className="grid-2" style={{ gap: 24 }}>
          <div>
            <div className="section-title">Satisfaction Metrics</div>
            {[
              { name: 'CSI Score', val: `${cs.csiScore}%`, pct: cs.csiScore, color: 'green' },
              { name: 'Wait Time Reduction', val: `${cs.avgWaitReduction}%`, pct: cs.avgWaitReduction, color: 'green' },
              { name: 'Digital Self-Service Adoption', val: `${cs.digitalSelfService}%`, pct: cs.digitalSelfService, color: 'green' },
              { name: 'Service Retention Rate', val: `${cs.serviceRetention}%`, pct: cs.serviceRetention, color: 'green' },
            ].map(m => (
              <div key={m.name} className="metric-item" style={{ marginBottom: 12 }}>
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className={`bar-fill ${m.color}`} style={{ width: `${m.pct}%` }}></div></div>
              </div>
            ))}
            <div className="divider" />
            <div className="section-title">Pain Point Reduction</div>
            {cs.topIssues.map(issue => (
              <div key={issue.issue} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <CheckCircle size={13} color="#10b981" />
                  <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{issue.issue}</span>
                </div>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: '#10b981' }}>{issue.reduction}% ↓</span>
              </div>
            ))}
          </div>
          <div>
            <div className="section-title">CSI Score Trend</div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={satisfactionData} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis domain={[85, 100]} tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="csi" name="CSI %" stroke={chartColors.green} strokeWidth={2.5} dot={{ fill: chartColors.green, r: 4 }} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
            <div style={{ marginTop: 16 }}>
              <div className="section-title">Overall Performance Radar</div>
              <ResponsiveContainer width="100%" height={220}>
                <RadarChart data={radarData}>
                  <PolarGrid stroke="rgba(255,255,255,0.08)" />
                  <PolarAngleAxis dataKey="metric" tick={{ fill: '#64748b', fontSize: 10 }} />
                  <Radar name="Current" dataKey="value" stroke={chartColors.blue} fill={chartColors.blue} fillOpacity={0.15} strokeWidth={2} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </KPISection>
    </div>
  );
}


