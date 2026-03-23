import { useState } from 'react';
import { Plus, Clock, CheckCircle, AlertCircle, Wrench, Pencil, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/ui/Modal';
import '../../components/ui/Modal.css';

const statusColors = { 'In Progress': 'badge-blue', 'Waiting Parts': 'badge-gold', 'Completed': 'badge-green', 'Pending Approval': 'badge-red' };
const typeColors = { Maintenance: 'badge-blue', Repair: 'badge-red', Warranty: 'badge-green', MPI: 'badge-purple' };

const EMPTY_RO = { customer: '', vehicle: '', advisor: '', tech: '', type: 'Maintenance', status: 'In Progress', arrived: '', promised: '', labor: '', parts: '' };

export default function ServiceWorkshop() {
  const { serviceOrders, addServiceOrder, updateServiceOrder, deleteServiceOrder } = useData();
  const [advisorFilter, setAdvisorFilter] = useState('All');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_RO);

  const advisors = ['All', ...new Set(serviceOrders.map(s => s.advisor))];
  const filtered = serviceOrders.filter(ro => advisorFilter === 'All' || ro.advisor === advisorFilter);

  const totalLabor = serviceOrders.reduce((a, s) => a + Number(s.labor), 0);
  const totalParts = serviceOrders.reduce((a, s) => a + Number(s.parts), 0);

  const openAdd = () => { setForm(EMPTY_RO); setEditingId(null); setModalOpen(true); };
  const openEdit = (ro) => { setForm({ ...ro }); setEditingId(ro.id); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingId(null); };

  const handleSave = (e) => {
    e.preventDefault();
    const total = Number(form.labor) + Number(form.parts);
    if (editingId) updateServiceOrder(editingId, { ...form, labor: Number(form.labor), parts: Number(form.parts), total });
    else addServiceOrder({ ...form });
    closeModal();
  };

  const handleDelete = () => { deleteServiceOrder(deleteTarget.id); setDeleteTarget(null); };
  const fld = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  // Advisor capacity from live data
  const advisorLoad = {};
  serviceOrders.forEach(ro => {
    if (!advisorLoad[ro.advisor]) advisorLoad[ro.advisor] = { current: 0, capacity: 3 };
    if (ro.status === 'In Progress' || ro.status === 'Pending Approval') advisorLoad[ro.advisor].current++;
  });

  return (
    <div>
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Open ROs', val: serviceOrders.length, color: '#3b82f6', icon: Wrench },
          { label: 'In Progress', val: serviceOrders.filter(s => s.status === 'In Progress').length, color: '#f59e0b', icon: Clock },
          { label: 'Completed Today', val: serviceOrders.filter(s => s.status === 'Completed').length, color: '#10b981', icon: CheckCircle },
          { label: 'Waiting Parts', val: serviceOrders.filter(s => s.status === 'Waiting Parts').length, color: '#ef4444', icon: AlertCircle },
        ].map(s => (
          <div key={s.label} className="card" style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{ width: 38, height: 38, background: `${s.color}18`, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center', color: s.color }}>
              <s.icon size={17} />
            </div>
            <div>
              <div className="kpi-label">{s.label}</div>
              <div style={{ fontSize: '1.5rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: s.color }}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid-3" style={{ marginBottom: 24 }}>
        <div className="card">
          <div className="section-title">Today's Labor Revenue</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#3b82f6' }}>${totalLabor.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="section-title">Today's Parts Revenue</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#f59e0b' }}>${totalParts.toLocaleString()}</div>
        </div>
        <div className="card">
          <div className="section-title">Total Service Revenue</div>
          <div style={{ fontSize: '2rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: '#10b981' }}>${(totalLabor + totalParts).toLocaleString()}</div>
        </div>
      </div>

      {/* Advisor Capacity */}
      <div className="card" style={{ marginBottom: 20 }}>
        <div className="card-header">
          <span className="card-title">Advisor & Bay Capacity</span>
          <span className="badge badge-blue">Real-time</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {Object.entries(advisorLoad).map(([advisor, data]) => (
            <div key={advisor} style={{ padding: 14, background: 'rgba(255,255,255,0.03)', borderRadius: 8, border: '1px solid var(--border)' }}>
              <div style={{ fontWeight: 600, fontSize: '0.875rem', marginBottom: 8 }}>{advisor}</div>
              <div className="metric-label-row" style={{ marginBottom: 4 }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Load</span>
                <span style={{ fontSize: '0.78rem', fontWeight: 700, color: data.current >= data.capacity ? '#ef4444' : '#10b981' }}>
                  {data.current}/{data.capacity}
                </span>
              </div>
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${Math.min((data.current / data.capacity) * 100, 100)}%`, background: data.current >= data.capacity ? 'linear-gradient(90deg,#ef4444,#f97316)' : 'linear-gradient(90deg,#10b981,#3b82f6)' }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Header */}
      <div className="page-header">
        <div className="page-header-info">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Workshop throughput, repair order management, and technician scheduling.
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}>
          <Plus size={18} style={{ marginRight: 8 }} />
          New RO
        </button>
      </div>

      {/* Action Bar */}
      <div className="actions-row">
        {advisors.map(a => (
          <button key={a} className={`btn ${advisorFilter === a ? 'btn-primary' : 'btn-secondary'} btn-sm`} onClick={() => setAdvisorFilter(a)}>{a}</button>
        ))}
      </div>

      <div style={{ marginBottom: 24 }}></div>

      <div className="card" style={{ padding: 0 }}>
        <div style={{ overflowX: 'auto' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>RO #</th>
                <th>Customer</th>
                <th>Vehicle</th>
                <th>Advisor</th>
                <th>Technician</th>
                <th>Type</th>
                <th>Arrived</th>
                <th>Promise</th>
                <th>Labor</th>
                <th>Parts</th>
                <th>Total</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(ro => (
                <tr key={ro.id}>
                  <td style={{ fontWeight: 600, color: '#3b82f6' }}>{ro.id}</td>
                  <td style={{ fontWeight: 600 }}>{ro.customer}</td>
                  <td style={{ fontSize: '0.82rem' }}>{ro.vehicle}</td>
                  <td style={{ fontSize: '0.82rem' }}>{ro.advisor}</td>
                  <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>{ro.tech}</td>
                  <td><span className={`badge ${typeColors[ro.type] || 'badge-gray'}`}>{ro.type}</span></td>
                  <td style={{ fontSize: '0.82rem' }}>{ro.arrived}</td>
                  <td style={{ fontSize: '0.82rem' }}>{ro.promised}</td>
                  <td style={{ color: '#3b82f6', fontWeight: 600 }}>{ro.labor > 0 ? `$${ro.labor}` : '—'}</td>
                  <td style={{ color: '#f59e0b', fontWeight: 600 }}>{ro.parts > 0 ? `$${ro.parts}` : '—'}</td>
                  <td style={{ fontWeight: 700, color: '#10b981' }}>{ro.total > 0 ? `$${ro.total}` : 'Warranty'}</td>
                  <td><span className={`badge ${statusColors[ro.status]}`}>{ro.status}</span></td>
                  <td>
                    <div style={{ display: 'flex', gap: 6 }}>
                      <button className="btn btn-secondary btn-sm" onClick={() => openEdit(ro)}><Pencil size={12} /></button>
                      <button className="btn btn-sm btn-danger" onClick={() => setDeleteTarget(ro)}><Trash2 size={12} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add/Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingId ? 'Edit Repair Order' : 'New Repair Order'} width={580}>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-grid-2">
            <div className="form-group">
              <label>Customer Name</label>
              <input required placeholder="Customer" value={form.customer} onChange={fld('customer')} />
            </div>
            <div className="form-group">
              <label>Vehicle</label>
              <input required placeholder="2022 Toyota Camry" value={form.vehicle} onChange={fld('vehicle')} />
            </div>
            <div className="form-group">
              <label>Service Advisor</label>
              <input placeholder="Ryan Adams" value={form.advisor} onChange={fld('advisor')} />
            </div>
            <div className="form-group">
              <label>Technician</label>
              <input placeholder="Mike Johnson" value={form.tech} onChange={fld('tech')} />
            </div>
            <div className="form-group">
              <label>RO Type</label>
              <select value={form.type} onChange={fld('type')}>
                <option>Maintenance</option>
                <option>Repair</option>
                <option>Warranty</option>
                <option>MPI</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={fld('status')}>
                <option>In Progress</option>
                <option>Waiting Parts</option>
                <option>Pending Approval</option>
                <option>Completed</option>
              </select>
            </div>
            <div className="form-group">
              <label>Arrival Time</label>
              <input placeholder="9:00 AM" value={form.arrived} onChange={fld('arrived')} />
            </div>
            <div className="form-group">
              <label>Promise Time</label>
              <input placeholder="2:00 PM" value={form.promised} onChange={fld('promised')} />
            </div>
            <div className="form-group">
              <label>Labor ($)</label>
              <input type="number" placeholder="0" value={form.labor} onChange={fld('labor')} />
            </div>
            <div className="form-group">
              <label>Parts ($)</label>
              <input type="number" placeholder="0" value={form.parts} onChange={fld('parts')} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Create RO'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Repair Order" width={400}>
        <div className="delete-confirm">
          <p>Delete repair order</p>
          <strong>{deleteTarget?.id} — {deleteTarget?.customer}?</strong>
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn btn-sm btn-danger" style={{ padding: '9px 18px' }} onClick={handleDelete}>Delete RO</button>
        </div>
      </Modal>
    </div>
  );
}


