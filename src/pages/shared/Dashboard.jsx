import { Link } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, ResponsiveContainer,
  XAxis, YAxis, Tooltip, CartesianGrid, PieChart, Pie, Cell
} from 'recharts';
import {
  Car, Users, Wrench, DollarSign, TrendingUp, TrendingDown,
  AlertCircle, CheckCircle, Clock, ArrowUpRight, Flame
} from 'lucide-react';
import { vehicles, leads, serviceOrders, deals, kpiMetrics, chartColors } from '../../data/mockData';

const months = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'];

const revenueData = months.map((m, i) => ({
  month: m,
  revenue: kpiMetrics.revenueGrowth.monthlyTrend[i],
  units: [48, 52, 55, 51, 58, 60, 63, 62][i],
}));

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div style={{ background: 'var(--bg-card)', border: '1px solid var(--border)', borderRadius: 8, padding: '10px 14px', fontSize: '0.8rem' }}>
      <div style={{ color: 'var(--text-secondary)', marginBottom: 4 }}>{label}</div>
      {payload.map((p) => (
        <div key={p.dataKey} style={{ color: p.color, fontWeight: 600 }}>
          {p.name}: {p.value}
        </div>
      ))}
    </div>
  );
};

const pieSources = [
  { name: 'Autotrader', value: 32, color: chartColors.blue },
  { name: 'Website', value: 26, color: chartColors.indigo },
  { name: 'Phone', value: 18, color: chartColors.gold },
  { name: 'Cars.com', value: 14, color: chartColors.green },
  { name: 'Other', value: 10, color: chartColors.teal },
];

export default function Dashboard() {
  const availableVehicles = vehicles.filter(v => v.status === 'Available').length;
  const hotLeads = leads.filter(l => l.status === 'Hot').length;
  const activeROs = serviceOrders.filter(s => s.status === 'In Progress').length;
  const totalDealsGross = deals.reduce((acc, d) => acc + d.gross + d.fiGross, 0);

  return (
    <div>
      {/* Alert */}
      <div className="alert-banner warning" style={{ marginBottom: 24 }}>
        <AlertCircle size={16} />
        <span><strong>2 parts low on stock</strong> — FLT-0912 and AIR-3315 below reorder point. Auto-PO initiated.</span>
      </div>

      {/* Top Stats Row */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Available Vehicles', value: availableVehicles, sub: `${vehicles.length} total units`, icon: Car, color: '#3b82f6', bg: 'rgba(59,130,246,0.1)', change: '+3 today', up: true, path: '/inventory' },
          { label: 'Active Leads', value: leads.length, sub: `${hotLeads} hot leads`, icon: Flame, color: '#ef4444', bg: 'rgba(239,68,68,0.1)', change: `${hotLeads} hot`, up: true, path: '/leads' },
          { label: 'Open Repair Orders', value: activeROs, sub: '1 waiting parts', icon: Wrench, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', change: '2 completed today', up: false, path: '/service' },
          { label: 'MTD Gross Profit', value: `$${(totalDealsGross / 1000).toFixed(0)}K`, sub: 'From active deals', icon: DollarSign, color: '#10b981', bg: 'rgba(16,185,129,0.1)', change: '+12% vs last month', up: true, path: '/sales' },
        ].map((stat) => (
          <Link key={stat.label} to={stat.path} className="card stat-card-link" style={{ padding: '20px', textDecoration: 'none', display: 'block' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div className="kpi-label">{stat.label}</div>
                <div style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Rajdhani, sans-serif', color: stat.color }}>{stat.value}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: 4 }}>{stat.sub}</div>
              </div>
              <div style={{ width: 40, height: 40, background: stat.bg, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', color: stat.color }}>
                <stat.icon size={18} />
              </div>
            </div>
            <div className={`kpi-change ${stat.up ? 'up' : 'down'}`} style={{ marginTop: 12 }}>
              {stat.up ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
              {stat.change}
            </div>
          </Link>
        ))}
      </div>


      {/* KPI Summary Highlight */}
      <div className="kpi-grid">
        <div className="kpi-card blue">
          <div className="kpi-icon blue"><TrendingUp size={20} /></div>
          <div className="kpi-label">Operational Efficiency</div>
          <div className="kpi-value blue">{kpiMetrics.operationalEfficiency.manualEntryReduction}%</div>
          <div className="kpi-sub">Manual data entry reduction</div>
          <div className="kpi-change up"><TrendingUp size={11} /> +15% vs baseline</div>
          <div className="metric-row" style={{ marginTop: 16 }}>
            {[
              { name: 'Automation Rate', val: `${kpiMetrics.operationalEfficiency.automationRate}%`, pct: kpiMetrics.operationalEfficiency.automationRate },
              { name: 'Data Accuracy', val: `${kpiMetrics.operationalEfficiency.dataAccuracy}%`, pct: 98.4 },
            ].map(m => (
              <div key={m.name} className="metric-item">
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className="bar-fill blue" style={{ width: `${m.pct}%` }}></div></div>
              </div>
            ))}
          </div>
        </div>

        <div className="kpi-card gold">
          <div className="kpi-icon gold"><DollarSign size={20} /></div>
          <div className="kpi-label">Revenue Growth</div>
          <div className="kpi-value gold">{kpiMetrics.revenueGrowth.fiPenetration}%</div>
          <div className="kpi-sub">F&I product penetration rate</div>
          <div className="kpi-change up"><TrendingUp size={11} /> +8% vs last quarter</div>
          <div className="metric-row" style={{ marginTop: 16 }}>
            {[
              { name: 'Sales Conversion', val: `${kpiMetrics.revenueGrowth.salesConversion}%`, pct: (kpiMetrics.revenueGrowth.salesConversion / kpiMetrics.revenueGrowth.salesConversionTarget) * 100 },
              { name: 'MTD Revenue', val: '$2.84M', pct: 82 },
            ].map(m => (
              <div key={m.name} className="metric-item">
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className="bar-fill gold" style={{ width: `${Math.min(m.pct, 100)}%` }}></div></div>
              </div>
            ))}
          </div>
        </div>

        <div className="kpi-card green">
          <div className="kpi-icon green"><CheckCircle size={20} /></div>
          <div className="kpi-label">Customer Satisfaction</div>
          <div className="kpi-value green">{kpiMetrics.customerSatisfaction.csiScore}%</div>
          <div className="kpi-sub">CSI Score — NPS: {kpiMetrics.customerSatisfaction.npsScore}</div>
          <div className="kpi-change up"><TrendingUp size={11} /> +3.4pts vs last month</div>
          <div className="metric-row" style={{ marginTop: 16 }}>
            {[
              { name: 'Wait Time Reduction', val: `${kpiMetrics.customerSatisfaction.avgWaitReduction}%`, pct: kpiMetrics.customerSatisfaction.avgWaitReduction },
              { name: 'Digital Self-Service', val: `${kpiMetrics.customerSatisfaction.digitalSelfService}%`, pct: kpiMetrics.customerSatisfaction.digitalSelfService },
            ].map(m => (
              <div key={m.name} className="metric-item">
                <div className="metric-label-row">
                  <span className="metric-name">{m.name}</span>
                  <span className="metric-val">{m.val}</span>
                </div>
                <div className="bar-track"><div className="bar-fill green" style={{ width: `${m.pct}%` }}></div></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid-2" style={{ marginBottom: 24 }}>
        {/* Revenue Trend */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Revenue Trend (Millions)</span>
            <span className="badge badge-green">+12% YTD</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={revenueData} margin={{ top: 5, right: 10, bottom: 0, left: -20 }}>
              <defs>
                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748b', fontSize: 11 }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="revenue" name="Revenue ($M)" stroke="#f59e0b" strokeWidth={2} fill="url(#revGrad)" dot={{ fill: '#f59e0b', r: 3 }} activeDot={{ r: 5 }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Lead Sources */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Lead Sources Distribution</span>
            <span className="badge badge-blue">This Month</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <ResponsiveContainer width={180} height={180}>
              <PieChart>
                <Pie data={pieSources} dataKey="value" cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={3}>
                  {pieSources.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
            <div style={{ flex: 1 }}>
              {pieSources.map((s) => (
                <div key={s.name} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <div style={{ width: 8, height: 8, borderRadius: 2, background: s.color }}></div>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{s.name}</span>
                  </div>
                  <span style={{ fontSize: '0.78rem', fontWeight: 600 }}>{s.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid-2">
        {/* Recent Leads */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">Hot Leads</span>
            <a href="/leads" style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', textDecoration: 'none' }}>View All →</a>
          </div>
          {leads.filter(l => l.status === 'Hot').map(lead => (
            <div key={lead.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="avatar" style={{ background: 'linear-gradient(135deg,#ef4444,#f97316)', color: 'white' }}>
                {lead.customer.charAt(0)}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{lead.customer}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{lead.interest} · {lead.source}</div>
              </div>
              <div>
                <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)', textAlign: 'right' }}>{lead.lastContact}</div>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10b981', textAlign: 'right', marginTop: 2 }}>Score: {lead.score}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Active Deals */}
        <div className="card">
          <div className="card-header">
            <span className="card-title">In-Progress Deals</span>
            <a href="/sales" style={{ fontSize: '0.78rem', color: 'var(--accent-primary)', textDecoration: 'none' }}>View All →</a>
          </div>
          {deals.filter(d => d.stage !== 'Funded').map(deal => (
            <div key={deal.id} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0', borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              <div className="avatar" style={{ background: 'linear-gradient(135deg,#3b82f6,#6366f1)', color: 'white', fontSize: '0.7rem' }}>
                {deal.customer.split(' ').map(n => n[0]).join('')}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>{deal.customer}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{deal.vehicle}</div>
              </div>
              <div>
                <span className={`badge ${deal.stage === 'Signing' ? 'badge-green' : deal.stage === 'F&I' ? 'badge-gold' : deal.stage === 'Contracting' ? 'badge-blue' : 'badge-gray'}`}>
                  {deal.stage}
                </span>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#10b981', textAlign: 'right', marginTop: 4 }}>
                  ${(deal.gross + deal.fiGross).toLocaleString()}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}


