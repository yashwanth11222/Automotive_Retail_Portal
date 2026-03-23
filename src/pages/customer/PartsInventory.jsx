import { useState } from 'react';
import { Search, Plus, Package, AlertTriangle, CheckCircle, RefreshCw, Pencil, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/ui/Modal';
import '../../components/ui/Modal.css';

const statusColors = { 'In Stock': 'badge-green', 'Low Stock': 'badge-gold', 'On Order': 'badge-blue' };
const categoryColors = { Brakes: 'badge-red', Filters: 'badge-blue', Fluids: 'badge-green', Suspension: 'badge-gold', Electrical: 'badge-purple' };

const EMPTY_PART = { partNo: '', description: '', category: 'Filters', supplier: '', onHand: '', reorderPoint: '', cost: '', retail: '', status: 'In Stock' };

function calcStatus(onHand, reorderPoint) {
  if (Number(onHand) === 0) return 'On Order';
  if (Number(onHand) <= Number(reorderPoint)) return 'Low Stock';
  return 'In Stock';
}

export default function PartsInventory() {
  const { parts, addPart, updatePart, deletePart } = useData();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingPartNo, setEditingPartNo] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_PART);

  const categories = ['All', ...new Set(parts.map(p => p.category))];
  const filtered = parts.filter(p => {
    const matchCat = categoryFilter === 'All' || p.category === categoryFilter;
    const matchSearch = !search || p.description.toLowerCase().includes(search.toLowerCase()) || p.partNo.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  const lowStock = parts.filter(p => p.status === 'Low Stock').length;
  const onOrder = parts.filter(p => p.status === 'On Order').length;
  const totalValue = parts.reduce((a, p) => a + (Number(p.onHand) * Number(p.cost)), 0);

  const openAdd = () => { setForm(EMPTY_PART); setEditingPartNo(null); setModalOpen(true); };
  const openEdit = (p) => { setForm({ ...p }); setEditingPartNo(p.partNo); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingPartNo(null); };

  const handleSave = (e) => {
    e.preventDefault();
    const updatedStatus = calcStatus(form.onHand, form.reorderPoint);
    const payload = { ...form, onHand: Number(form.onHand), reorderPoint: Number(form.reorderPoint), cost: Number(form.cost), retail: Number(form.retail), status: updatedStatus };
    if (editingPartNo) updatePart(editingPartNo, payload);
    else addPart(payload);
    closeModal();
  };

  const handleDelete = () => { deletePart(deleteTarget.partNo); setDeleteTarget(null); };
  const fld = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  return (
    <div>
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total SKUs', val: parts.length, color: '#3b82f6', icon: Package },
          { label: 'Low Stock Alerts', val: lowStock, color: '#f59e0b', icon: AlertTriangle },
          { label: 'On Order', val: onOrder, color: '#6366f1', icon: RefreshCw },
          { label: 'Inventory Value', val: `$${totalValue.toLocaleString()}`, color: '#10b981', icon: CheckCircle },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, background: `${s.color}18`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
              <s.icon size={17} />
            </div>
            <div>
              <div className="kpi-label">{s.label}</div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: s.color }}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Live alerts from state */}
      {parts.filter(p => p.status !== 'In Stock').map(p => (
        <div key={p.partNo} className={`alert-banner ${p.status === 'Low Stock' ? 'warning' : 'info'}`} style={{ marginBottom: 10 }}>
          <AlertTriangle size={14} />
          <span><strong>{p.partNo}</strong> — {p.description}: {p.status} ({p.onHand} on hand, reorder at {p.reorderPoint}). Supplier: {p.supplier}</span>
        </div>
      ))}

      {/* Header */}
      <div className="page-header">
        <div className="page-header-info">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Real-time tracking of parts inventory, reorder points, and supplier data.
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={18} style={{ marginRight: 8 }} />
          Add Part
        </button>
      </div>

      {/* Action Bar */}
      <div className="actions-row">
        <div style={{ position: 'relative', flex: 1, maxWidth: 400 }}>
          <Search size={18} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input 
            style={{ width: '100%', paddingLeft: 40 }} 
            placeholder="Search Part # or name..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="All">All Categories</option>
          {categories.filter(c => c !== 'All').map(c => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div style={{ marginBottom: 24 }}></div>

      {/* Table Container */}
      <div className="table-container card-fluid animate-in">
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>Part #</th>
                <th>Description</th>
                <th>Category</th>
                <th>Supplier</th>
                <th>On Hand</th>
                <th>Cost</th>
                <th>Retail</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.partNo}>
                  <td style={{ fontWeight: 700, color: 'var(--accent-primary)', fontFamily: 'monospace' }}>{p.partNo}</td>
                  <td style={{ fontWeight: 600 }}>{p.description}</td>
                  <td><span className={`badge ${categoryColors[p.category] || 'badge-gray'}`}>{p.category}</span></td>
                  <td style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{p.supplier}</td>
                  <td>
                    <span style={{ 
                      fontWeight: 700, 
                      color: p.onHand === 0 ? 'var(--accent-error)' : p.onHand <= p.reorderPoint ? 'var(--accent-warning)' : 'var(--accent-success)' 
                    }}>
                      {p.onHand}
                    </span>
                  </td>
                  <td>${p.cost}</td>
                  <td style={{ fontWeight: 600 }}>${p.retail}</td>
                  <td><span className={`badge ${statusColors[p.status]}`}>{p.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 8 }}>
                      <button className="btn-sm-icon" onClick={() => openEdit(p)} title="Edit"><Pencil size={12} /></button>
                      <button className="btn-sm-icon danger" onClick={() => setDeleteTarget(p)} title="Delete"><Trash2 size={12} /></button>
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

      {/* OEM Catalog */}
      <div style={{ marginTop: 24 }}>
        <div className="card">
          <div className="card-header">
            <span className="card-title">Manufacturer Catalog Integration</span>
            <span className="badge badge-green">OEM Connected</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
            {['Ford Motorcraft', 'ACDelco GM', 'Mopar', 'Honda OEM', 'Toyota Genuine', 'BMW Genuine'].map(cat => (
              <div key={cat} style={{ padding: '14px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 8, height: 8, background: '#10b981', borderRadius: '50%', animation: 'pulse 2s infinite' }}></div>
                <div>
                  <div style={{ fontSize: '0.84rem', fontWeight: 600 }}>{cat}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Online · Price feed active</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingPartNo ? 'Edit Part' : 'Add New Part'} width={560}>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-grid-2">
            <div className="form-group">
              <label>Part Number</label>
              <input required placeholder="BRK-1234" value={form.partNo} onChange={fld('partNo')} disabled={!!editingPartNo} />
            </div>
            <div className="form-group">
              <label>Category</label>
              <select value={form.category} onChange={fld('category')}>
                <option>Brakes</option>
                <option>Filters</option>
                <option>Fluids</option>
                <option>Suspension</option>
                <option>Electrical</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-group" style={{ gridColumn: '1 / -1' }}>
              <label>Description</label>
              <input required placeholder="Front Brake Pad Set - OEM" value={form.description} onChange={fld('description')} />
            </div>
            <div className="form-group">
              <label>Supplier</label>
              <input placeholder="Ford Motorcraft" value={form.supplier} onChange={fld('supplier')} />
            </div>
            <div className="form-group">
              <label>On Hand (qty)</label>
              <input type="number" min="0" placeholder="10" value={form.onHand} onChange={fld('onHand')} />
            </div>
            <div className="form-group">
              <label>Reorder Point</label>
              <input type="number" min="0" placeholder="5" value={form.reorderPoint} onChange={fld('reorderPoint')} />
            </div>
            <div className="form-group">
              <label>Cost ($)</label>
              <input type="number" min="0" placeholder="42" value={form.cost} onChange={fld('cost')} />
            </div>
            <div className="form-group">
              <label>Retail Price ($)</label>
              <input type="number" min="0" placeholder="89" value={form.retail} onChange={fld('retail')} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingPartNo ? 'Save Changes' : 'Add Part'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Part" width={400}>
        <div className="delete-confirm">
          <p>Delete part</p>
          <strong>{deleteTarget?.partNo} — {deleteTarget?.description}?</strong>
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn btn-sm btn-danger" style={{ padding: '9px 18px' }} onClick={handleDelete}>Delete Part</button>
        </div>
      </Modal>
    </div>
  );
}


