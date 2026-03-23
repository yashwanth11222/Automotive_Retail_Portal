import { useState } from 'react';
import { Search, Filter, Plus, Trash2, Pencil, Car, CheckCircle, AlertCircle, TrendingUp } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/ui/Modal';
import '../../components/ui/Modal.css';

const statusColor = {
  'Available': 'badge-green',
  'In-Transit': 'badge-blue',
  'Reconditioning': 'badge-gold',
  'Factory Order': 'badge-purple',
};
const typeColor = { New: 'badge-blue', Used: 'badge-gold', CPO: 'badge-purple' };

const EMPTY_VEHICLE = {
  year: '', make: '', model: '', trim: '', color: '', vin: '', type: 'New',
  status: 'Available', msrp: '', days: '', location: '', profit: '', kbbVal: '',
};

export default function VehicleInventory() {
  const { vehicles, addVehicle, updateVehicle, deleteVehicle } = useData();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_VEHICLE);

  const filtered = vehicles.filter(v => {
    const matchType = filter === 'All' || v.type === filter;
    const matchSearch = !search || `${v.make} ${v.model} ${v.stock} ${v.vin} ${v.status}`.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  const openAdd = () => { setForm(EMPTY_VEHICLE); setEditingId(null); setModalOpen(true); };
  const openEdit = (v) => { setForm({ ...v }); setEditingId(v.id); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingId(null); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) updateVehicle(editingId, form);
    else addVehicle(form);
    closeModal();
  };

  const handleDelete = () => {
    deleteVehicle(deleteTarget.id);
    setDeleteTarget(null);
  };

  const f = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const availableVehicles = vehicles.filter(v => v.status === 'Available').length;
  const avgDays = Math.round(
    vehicles.filter(v => v.days > 0).reduce((a, v) => a + v.days, 0) / (vehicles.filter(v => v.days > 0).length || 1)
  );
  const totalValue = vehicles.reduce((a, v) => a + (Number(v.msrp) || 0), 0);

  return (
    <div>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginBottom: 24 }}>
        {[
          { label: 'New Units', val: vehicles.filter(v => v.type === 'New').length, color: '#3b82f6', icon: Car },
          { label: 'Used Units', val: vehicles.filter(v => v.type === 'Used').length, color: '#f59e0b', icon: Car },
          { label: 'CPO Units', val: vehicles.filter(v => v.type === 'CPO').length, color: '#6366f1', icon: Car },
          { label: 'In Reconditioning', val: vehicles.filter(v => v.status === 'Reconditioning').length, color: '#ef4444', icon: AlertCircle },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, background: `${s.color}18`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
              <s.icon size={17} />
            </div>
            <div>
              <div className="kpi-label" style={{ marginBottom: 2 }}>{s.label}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: s.color }}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="section-title">Avg Days on Lot</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: avgDays > 30 ? '#ef4444' : '#10b981' }}>{avgDays} days</div>
          <div className="kpi-sub">Target: &lt;30 days</div>
        </div>
        <div className="card">
          <div className="section-title">Avg Gross Per Unit</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#f59e0b' }}>
            ${Math.round(vehicles.filter(v => v.profit > 0).reduce((a, v) => a + Number(v.profit), 0) / (vehicles.filter(v => v.profit > 0).length || 1)).toLocaleString()}
          </div>
          <div className="kpi-sub">Average across all units</div>
        </div>
        <div className="card">
          <div className="section-title">Inventory Value</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#3b82f6' }}>
            ${(totalValue / 1000000).toFixed(2)}M
          </div>
          <div className="kpi-sub">Total MSRP value on lot</div>
        </div>
      </div>

      {/* Header with Title and Create Button */}
      <div className="page-header">
        <div className="page-header-info">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Manage and track your dealership's vehicle assets and appraisals.
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={18} style={{ marginRight: 8 }} />
          Add Vehicle
        </button>
      </div>

      {/* Action Bar: Search and Filters */}
      <div className="actions-row">
        <div className="search-bar">
          <Search size={14} />
          <input placeholder="Search stock, VIN, make, model..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'New', 'Used', 'CPO'].map(f => (
          <button key={f} className={`btn ${filter === f ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      <div style={{ marginBottom: 24 }}></div>

      {/* Table Container */}
      <div className="table-container card-fluid animate-in">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Stock #</th>
                <th>Vehicle Info</th>
                <th>VIN</th>
                <th>Type</th>
                <th>Status</th>
                <th>MSRP</th>
                <th>Days</th>
                <th>Location</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(v => (
                <tr key={v.id}>
                  <td style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{v.stock}</td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{v.year} {v.make} {v.model}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{v.trim} · {v.color}</div>
                  </td>
                  <td style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{v.vin}</td>
                  <td><span className={`badge ${typeColor[v.type]}`}>{v.type}</span></td>
                  <td><span className={`badge ${statusColor[v.status] || 'badge-gray'}`}>{v.status}</span></td>
                  <td style={{ fontWeight: 700 }}>${Number(v.msrp).toLocaleString()}</td>
                  <td>
                    <span style={{ 
                      color: v.days > 30 ? 'var(--accent-error)' : v.days > 15 ? 'var(--accent-warning)' : 'var(--accent-success)',
                      fontWeight: 700 
                    }}>
                      {v.days > 0 ? `${v.days}d` : '—'}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.8rem' }}>{v.location}</td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-sm-icon" onClick={() => openEdit(v)} title="Edit"><Pencil size={12} /></button>
                      <button className="btn-sm-icon danger" onClick={() => setDeleteTarget(v)} title="Delete"><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <style>{`
        .btn-sm-icon {
          width: 30px; height: 30px; border-radius: 6px; border: 1px solid var(--border);
          background: none; color: var(--text-secondary); cursor: pointer;
          display: flex; align-items: center; justify-content: center; transition: all 0.2s;
        }
        .btn-sm-icon:hover { border-color: var(--accent-primary); color: var(--accent-primary); background: rgba(59, 130, 246, 0.05); }
        .btn-sm-icon.danger:hover { border-color: var(--accent-error); color: var(--accent-error); background: rgba(239, 68, 68, 0.05); }
      `}</style>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingId ? 'Edit Vehicle' : 'Add New Vehicle'} width={600}>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-grid-2">
            <div className="form-group">
              <label>Year</label>
              <input required placeholder="2024" value={form.year} onChange={f('year')} />
            </div>
            <div className="form-group">
              <label>Make</label>
              <input required placeholder="Ford" value={form.make} onChange={f('make')} />
            </div>
            <div className="form-group">
              <label>Model</label>
              <input required placeholder="F-150" value={form.model} onChange={f('model')} />
            </div>
            <div className="form-group">
              <label>Trim</label>
              <input placeholder="XLT SuperCrew" value={form.trim} onChange={f('trim')} />
            </div>
            <div className="form-group">
              <label>Color</label>
              <input placeholder="Oxford White" value={form.color} onChange={f('color')} />
            </div>
            <div className="form-group">
              <label>VIN</label>
              <input placeholder="1FTFW1E55NKD12345" value={form.vin} onChange={f('vin')} />
            </div>
            <div className="form-group">
              <label>Type</label>
              <select value={form.type} onChange={f('type')}>
                <option>New</option>
                <option>Used</option>
                <option>CPO</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={f('status')}>
                <option>Available</option>
                <option>In-Transit</option>
                <option>Reconditioning</option>
                <option>Factory Order</option>
              </select>
            </div>
            <div className="form-group">
              <label>MSRP ($)</label>
              <input type="number" required placeholder="52400" value={form.msrp} onChange={f('msrp')} />
            </div>
            <div className="form-group">
              <label>Days on Lot</label>
              <input type="number" placeholder="0" value={form.days} onChange={f('days')} />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input placeholder="Lot A / Showroom" value={form.location} onChange={f('location')} />
            </div>
            <div className="form-group">
              <label>Front Gross ($)</label>
              <input type="number" placeholder="3200" value={form.profit} onChange={f('profit')} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Vehicle'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm Modal */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Vehicle" width={400}>
        <div className="delete-confirm">
          <p>Are you sure you want to delete</p>
          <strong>{deleteTarget?.year} {deleteTarget?.make} {deleteTarget?.model} ({deleteTarget?.stock})?</strong>
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn btn-sm btn-danger" style={{ padding: '9px 18px' }} onClick={handleDelete}>Delete Vehicle</button>
        </div>
      </Modal>
    </div>
  );
}


