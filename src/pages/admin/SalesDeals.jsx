import { useState } from 'react';
  import {Plus, Search, FileText, DollarSign, TrendingUp, CheckCircle, Pencil, Trash2} from 'lucide-react';
  import {useData} from '../../context/DataContext';
  import Modal from '../../components/ui/Modal';
  import '../../components/ui/Modal.css';

  const stageColors = {'Desking': 'badge-gray', 'F&I': 'badge-gold', 'Contracting': 'badge-blue', 'Signing': 'badge-purple', 'Funded': 'badge-green' };
  const typeColors = {Finance: 'badge-blue', Lease: 'badge-purple', Cash: 'badge-gold' };

  const EMPTY_DEAL = {customer: '', vehicle: '', type: 'Finance', salesperson: '', gross: '', fiGross: '', stage: 'Desking', tradeIn: 'None', fiProducts: [] };

  export default function SalesDeals() {
  const {deals, addDeal, updateDeal, deleteDeal} = useData();
  const [activeTab, setActiveTab] = useState('Deals');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_DEAL);
  const [search, setSearch] = useState('');

  const filteredDeals = deals.filter(d =>
  !search || `${d.customer} ${d.vehicle} ${d.id}`.toLowerCase().includes(search.toLowerCase())
  );

  const totalGross = deals.reduce((a, d) => a + Number(d.gross), 0);
  const totalFiGross = deals.reduce((a, d) => a + Number(d.fiGross), 0);
  const avgFiPerDeal = deals.length ? Math.round(totalFiGross / deals.length) : 0;

  const openAdd = () => {setForm(EMPTY_DEAL); setEditingId(null); setModalOpen(true); };
  const openEdit = (d) => {setForm({ ...d, fiProducts: d.fiProducts || [] }); setEditingId(d.id); setModalOpen(true); };
  const closeModal = () => {setModalOpen(false); setEditingId(null); };

  const handleSave = (e) => {
    e.preventDefault();
  const payload = {...form, gross: Number(form.gross), fiGross: Number(form.fiGross) };
  if (editingId) updateDeal(editingId, payload);
  else addDeal(payload);
  closeModal();
  };

  const handleDelete = () => {deleteDeal(deleteTarget.id); setDeleteTarget(null); };
  const f = (field) => (e) => setForm(prev => ({...prev, [field]: e.target.value }));

  return (
  <div>
    <div className="grid-4" style={{ marginBottom: 24 }}>
      {[
        { label: 'Active Deals', val: deals.length, sub: 'In pipeline', color: '#3b82f6', icon: FileText },
        { label: 'Total Front Gross', val: `$${totalGross.toLocaleString()}`, sub: 'Across all deals', color: '#f59e0b', icon: DollarSign },
        { label: 'Total F&I Gross', val: `$${totalFiGross.toLocaleString()}`, sub: `Avg: $${avgFiPerDeal}/deal`, color: '#10b981', icon: TrendingUp },
        { label: 'Funded Deals', val: deals.filter(d => d.stage === 'Funded').length, sub: 'This month', color: '#6366f1', icon: CheckCircle },
      ].map(s => (
        <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, background: `${s.color}18`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
            <s.icon size={17} />
          </div>
          <div>
            <div className="kpi-label">{s.label}</div>
            <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: s.color }}>{s.val}</div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{s.sub}</div>
          </div>
        </div>
      ))}
    </div>

    {/* Header */}
    <div className="page-header">
      <div className="page-header-info">
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
          Deal desking, F&I integration, and electronic contracting dashboard.
        </p>
      </div>
      <button className="btn btn-primary" onClick={openAdd}>
        <Plus size={18} style={{ marginRight: 8 }} />
        New Deal
      </button>
    </div>

    <div className="alert-banner info" style={{ marginBottom: 20 }}>
      <TrendingUp size={15} />
      <span><strong>F&I Penetration: {deals.length ? Math.round((deals.filter(d => d.fiProducts?.length > 0).length / deals.length) * 100) : 0}%</strong> — Target: 75% overall.</span>
    </div>

    <div className="tab-nav mb-24">
      {['Deals', 'F&I Breakdown', 'Interactive Desking'].map(t => (
        <button key={t} className={`tab-btn ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>{t}</button>
      ))}
    </div>

    {activeTab === 'Deals' && (
      <div>
        <div className="actions-row">
          <div className="search-bar" style={{ flex: 1, maxWidth: 400 }}>
            <Search size={14} />
            <input placeholder="Search customer, vehicle, deal ID..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
        </div>
        <div style={{ marginBottom: 24 }}></div>
        <div className="card" style={{ padding: 0 }}>
          <div style={{ overflowX: 'auto' }}>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Deal ID</th>
                  <th>Customer</th>
                  <th>Vehicle</th>
                  <th>Type</th>
                  <th>F&I Products</th>
                  <th>Front Gross</th>
                  <th>F&I Gross</th>
                  <th>Stage</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredDeals.map(d => (
                  <tr key={d.id}>
                    <td style={{ fontWeight: 600, color: '#3b82f6' }}>{d.id}</td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{d.customer}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{d.salesperson}</div>
                    </td>
                    <td style={{ fontSize: '0.82rem' }}>{d.vehicle}</td>
                    <td><span className={`badge ${typeColors[d.type]}`}>{d.type}</span></td>
                    <td>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
                        {d.fiProducts?.length > 0
                          ? d.fiProducts.map(p => <span key={p} className="badge badge-purple" style={{ fontSize: '0.65rem' }}>{p}</span>)
                          : <span style={{ color: 'var(--text-muted)', fontSize: '0.78rem' }}>None</span>}
                      </div>
                    </td>
                    <td style={{ fontWeight: 700, color: '#f59e0b' }}>${Number(d.gross).toLocaleString()}</td>
                    <td style={{ fontWeight: 700, color: '#10b981' }}>${Number(d.fiGross).toLocaleString()}</td>
                    <td><span className={`badge ${stageColors[d.stage]}`}>{d.stage}</span></td>
                    <td>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <button className="btn btn-secondary btn-sm" onClick={() => openEdit(d)} style={{ color: 'var(--accent-primary)', borderColor: 'var(--accent-primary)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Pencil size={12} /> Edit
                        </button>
                        <button className="btn btn-sm btn-danger" onClick={() => setDeleteTarget(d)} style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)', display: 'flex', alignItems: 'center', gap: 4 }}>
                          <Trash2 size={12} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    )}

    {activeTab === 'F&I Breakdown' && (
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>F&I Product Penetration</div>
          {[
            { product: 'GAP Insurance', sold: deals.filter(d => d.fiProducts?.includes('Gap')).length },
            { product: 'Extended Warranty', sold: deals.filter(d => d.fiProducts?.includes('Ext Warranty')).length },
            { product: 'Tire & Wheel', sold: deals.filter(d => d.fiProducts?.includes('Tire & Wheel')).length },
            { product: 'Theft Protection', sold: deals.filter(d => d.fiProducts?.includes('Theft')).length },
          ].map(p => (
            <div key={p.product} className="metric-item" style={{ marginBottom: 14 }}>
              <div className="metric-label-row">
                <span className="metric-name">{p.product}</span>
                <span className="metric-val">{p.sold}/{deals.length} deals ({deals.length ? Math.round((p.sold / deals.length) * 100) : 0}%)</span>
              </div>
              <div className="bar-track">
                <div className="bar-fill blue" style={{ width: `${deals.length ? (p.sold / deals.length) * 100 : 0}%` }}></div>
              </div>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Digital Credit Decisioning</div>
          {[
            { label: 'Applications Submitted', val: deals.filter(d => d.type === 'Finance').length, color: '#3b82f6' },
            { label: 'Approved', val: deals.filter(d => d.type === 'Finance' && d.stage !== 'Desking').length, color: '#10b981' },
            { label: 'E-Signed Documents', val: deals.filter(d => d.stage === 'Funded' || d.stage === 'Signing').length, color: '#6366f1' },
          ].map(r => (
            <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, marginBottom: 8, border: '1px solid var(--border)' }}>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{r.label}</span>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: r.color }}>{r.val}</span>
            </div>
          ))}
        </div>
      </div>
    )}

    {activeTab === 'Interactive Desking' && (
      <div className="grid-2">
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Deal Scenario Builder</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Vehicle MSRP', value: '$52,400' },
              { label: 'Trade-In Value (KBB)', value: '$24,500' },
              { label: 'Down Payment', value: '$5,000' },
              { label: 'Finance Term', value: '72 months' },
              { label: 'APR Rate', value: '6.49%' },
            ].map(field => (
              <div key={field.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)' }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>{field.label}</span>
                <span style={{ fontSize: '0.95rem', fontWeight: 700 }}>{field.value}</span>
              </div>
            ))}
            <div className="divider" />
            <div style={{ padding: '12px 14px', background: 'rgba(59,130,246,0.08)', borderRadius: 8, border: '1px solid rgba(59,130,246,0.2)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                <span style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>Est. Monthly Payment</span>
                <span style={{ fontSize: '1.3rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#3b82f6' }}>$742/mo</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Total Amount Financed</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600 }}>$22,900</span>
              </div>
            </div>
            <button className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>Submit to Lender</button>
          </div>
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom: 16 }}>Lease vs Purchase Comparison</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {['Finance', 'Lease'].map(type => (
              <div key={type} style={{ padding: 16, background: type === 'Finance' ? 'rgba(59,130,246,0.06)' : 'rgba(245,158,11,0.06)', borderRadius: 10, border: `1px solid ${type === 'Finance' ? 'rgba(59,130,246,0.2)' : 'rgba(245,158,11,0.2)'}` }}>
                <div style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em', color: type === 'Finance' ? '#3b82f6' : '#f59e0b', marginBottom: 12 }}>{type}</div>
                {[
                  { label: 'Monthly', val: type === 'Finance' ? '$742' : '$498' },
                  { label: 'Term', val: type === 'Finance' ? '72 mo' : '36 mo' },
                  { label: 'Miles/yr', val: type === 'Finance' ? 'Unlimited' : '12,000' },
                  { label: 'Ownership', val: type === 'Finance' ? 'Full' : 'Return' },
                ].map(r => (
                  <div key={r.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{r.label}</span>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>{r.val}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    )}

    {/* Add/Edit Modal */}
    <Modal isOpen={modalOpen} onClose={closeModal} title={editingId ? 'Edit Deal' : 'New Deal'} width={560}>
      <form onSubmit={handleSave} className="form-grid">
        <div className="form-grid-2">
          <div className="form-group">
            <label>Customer Name</label>
            <input required placeholder="John Doe" value={form.customer} onChange={f('customer')} />
          </div>
          <div className="form-group">
            <label>Vehicle</label>
            <input required placeholder="2024 Ford F-150" value={form.vehicle} onChange={f('vehicle')} />
          </div>
          <div className="form-group">
            <label>Deal Type</label>
            <select value={form.type} onChange={f('type')}>
              <option>Finance</option>
              <option>Lease</option>
              <option>Cash</option>
            </select>
          </div>
          <div className="form-group">
            <label>Stage</label>
            <select value={form.stage} onChange={f('stage')}>
              <option>Desking</option>
              <option>F&I</option>
              <option>Contracting</option>
              <option>Signing</option>
              <option>Funded</option>
            </select>
          </div>
          <div className="form-group">
            <label>Salesperson</label>
            <input placeholder="Sales Agent" value={form.salesperson} onChange={f('salesperson')} />
          </div>
          <div className="form-group">
            <label>Trade-In</label>
            <input placeholder="None or description" value={form.tradeIn} onChange={f('tradeIn')} />
          </div>
          <div className="form-group">
            <label>Front Gross ($)</label>
            <input type="number" placeholder="2500" value={form.gross} onChange={f('gross')} />
          </div>
          <div className="form-group">
            <label>F&I Gross ($)</label>
            <input type="number" placeholder="1200" value={form.fiGross} onChange={f('fiGross')} />
          </div>
        </div>
        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
          <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Create Deal'}</button>
        </div>
      </form>
    </Modal>

    {/* Delete Confirm */}
    <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Deal" width={400}>
      <div className="delete-confirm">
        <p>Delete deal</p>
        <strong>{deleteTarget?.id} — {deleteTarget?.customer}?</strong>
      </div>
      <div className="form-actions">
        <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
        <button className="btn btn-sm btn-danger" style={{ padding: '9px 18px' }} onClick={handleDelete}>Delete Deal</button>
      </div>
    </Modal>
  </div>
  );
}


