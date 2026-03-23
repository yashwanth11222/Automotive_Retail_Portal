import { useState } from 'react';
import { Search, Plus, Flame, ThumbsUp, Minus, Phone, Mail, User, Pencil, Trash2 } from 'lucide-react';
import { useData } from '../../context/DataContext';
import Modal from '../../components/ui/Modal';
import '../../components/ui/Modal.css';

const SUPPORT_EMAIL = 'ysai7296@gmail.com';

const statusColors = { Hot: 'badge-red', Warm: 'badge-gold', Cold: 'badge-gray' };
const sourceColors = { Autotrader: 'badge-blue', Website: 'badge-green', Phone: 'badge-purple', 'Cars.com': 'badge-gold', TrueCar: 'badge-blue', 'Web Chat': 'badge-green' };

const EMPTY_LEAD = { customer: '', email: '', phone: '', source: 'Website', interest: '', status: 'Warm', assignedTo: '', score: 60 };

export default function LeadManagement() {
  const { leads, addLead, updateLead, deleteLead } = useData();
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(EMPTY_LEAD);

  const filtered = leads.filter(l => {
    const matchStatus = filter === 'All' || l.status === filter;
    const matchSearch = !search || l.customer.toLowerCase().includes(search.toLowerCase()) || l.interest.toLowerCase().includes(search.toLowerCase());
    return matchStatus && matchSearch;
  });

  const openAdd = () => { setForm(EMPTY_LEAD); setEditingId(null); setModalOpen(true); };
  const openEdit = (l) => { setForm({ ...l }); setEditingId(l.id); setModalOpen(true); };
  const closeModal = () => { setModalOpen(false); setEditingId(null); };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingId) updateLead(editingId, { ...form, score: Number(form.score) });
    else addLead({ ...form, score: Number(form.score) });
    closeModal();
  };

  const handleDelete = () => { deleteLead(deleteTarget.id); setDeleteTarget(null); };

  const f = (field) => (e) => setForm(prev => ({ ...prev, [field]: e.target.value }));

  const handleEmail = (lead) => {
    const subject = encodeURIComponent(`Follow-up: ${lead.customer} — ${lead.interest}`);
    const body = encodeURIComponent(
      `Hi,\n\nFollowing up on your inquiry about the ${lead.interest}.\n\nLead ID: ${lead.id}\nSource: ${lead.source}\nStatus: ${lead.status}\n\nPlease let me know if you have any questions.\n\nBest regards,\nNexgile-Test Automotive`
    );
    window.open(`mailto:${SUPPORT_EMAIL}?subject=${subject}&body=${body}`, '_blank');
  };

  return (
    <div>
      {/* Summary */}
      <div className="grid-4" style={{ marginBottom: 24 }}>
        {[
          { label: 'Total Leads', val: leads.length, color: '#3b82f6', icon: User },
          { label: 'Hot Leads', val: leads.filter(l => l.status === 'Hot').length, color: '#ef4444', icon: Flame },
          { label: 'Warm Leads', val: leads.filter(l => l.status === 'Warm').length, color: '#f59e0b', icon: ThumbsUp },
          { label: 'Cold Leads', val: leads.filter(l => l.status === 'Cold').length, color: '#64748b', icon: Minus },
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

      <div className="alert-banner info" style={{ marginBottom: 20 }}>
        <Phone size={15} />
        <span><strong>Follow-up automation active</strong> — Emails routed to {SUPPORT_EMAIL}. Click Email on any lead card to compose.</span>
      </div>

      {/* Header */}
      <div className="page-header">
        <div className="page-header-info">
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Omnichannel lead capture, automated scoring, and sales routing dashboard.
          </p>
        </div>
        <button className="btn btn-primary" onClick={openAdd}> {/* Changed to openAdd */}
          <Plus size={18} style={{ marginRight: 8 }} />
          Capture Lead
        </button>
      </div>

      {/* Filter Row */}
      <div className="actions-row">
        <div className="search-bar" style={{ flex: 1, maxWidth: 400 }}>
          <Search size={14} />
          <input placeholder="Search customer or vehicle..." value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        {['All', 'Hot', 'Warm', 'Cold'].map(s => (
          <button 
            key={s} 
            className={`btn ${filter === s ? 'btn-primary' : ''}`}
            style={{ 
              background: filter === s ? '' : 'var(--bg-card)', 
              color: filter === s ? '' : 'var(--text-secondary)',
              border: filter === s ? '' : '1px solid var(--border)' 
            }}
            onClick={() => setFilter(s)}
          >
            {s} Leads
          </button>
        ))}
      </div>

      <div style={{ marginBottom: 32 }}></div>

      {/* Leads Grid */}
      <div className="grid-2">
        {filtered.map(lead => (
          <div key={lead.id} className={`lead-card ${lead.status.toLowerCase()}`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <div className="avatar" style={{ background: lead.status === 'Hot' ? 'linear-gradient(135deg,#ef4444,#f97316)' : 'linear-gradient(135deg,#3b82f6,#6366f1)', color: 'white' }}>
                  {lead.customer.charAt(0)}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: '0.9rem' }}>{lead.customer}</div>
                  <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>{lead.id}</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                <span className={`badge ${statusColors[lead.status]}`}>{lead.status}</span>
                <span style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>{lead.lastContact}</span>
              </div>
            </div>

            <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: 10 }}>
              <div style={{ marginBottom: 4 }}>🚗 <strong style={{ color: 'var(--text-primary)' }}>{lead.interest}</strong></div>
              {lead.assignedTo && <div>👤 Assigned to {lead.assignedTo}</div>}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <span className={`badge ${sourceColors[lead.source] || 'badge-gray'}`}>{lead.source}</span>
              <div style={{ flex: 1 }} />
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)' }}>Score</div>
              <div style={{ fontSize: '1rem', fontWeight: 800, fontFamily: 'Rajdhani,sans-serif', color: lead.score >= 80 ? '#ef4444' : lead.score >= 60 ? '#f59e0b' : '#64748b' }}>
                {lead.score}
              </div>
            </div>

            <div className="bar-track" style={{ marginBottom: 12 }}>
              <div className="bar-fill" style={{ width: `${lead.score}%`, background: lead.score >= 80 ? 'linear-gradient(90deg,#ef4444,#f97316)' : lead.score >= 60 ? 'linear-gradient(90deg,#f59e0b,#f97316)' : '#475569' }}></div>
            </div>

            <div style={{ display: 'flex', gap: 6 }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                <Phone size={12} /> Call
              </button>
              <button
                className="btn btn-secondary btn-sm"
                style={{ flex: 1, justifyContent: 'center' }}
                onClick={() => handleEmail(lead)}
                title={`Send email to ${SUPPORT_EMAIL}`}
              >
                <Mail size={12} /> Email
              </button>
              <button className="btn btn-secondary btn-sm" onClick={() => openEdit(lead)} title="Edit lead">
                <Pencil size={12} />
              </button>
              <button className="btn btn-sm btn-danger" onClick={() => setDeleteTarget(lead)} title="Delete lead">
                <Trash2 size={12} />
              </button>
              <button className="btn btn-primary btn-sm" style={{ flex: 1, justifyContent: 'center' }}>
                Start Deal
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add / Edit Modal */}
      <Modal isOpen={modalOpen} onClose={closeModal} title={editingId ? 'Edit Lead' : 'Add New Lead'} width={560}>
        <form onSubmit={handleSave} className="form-grid">
          <div className="form-grid-2">
            <div className="form-group">
              <label>Customer Name</label>
              <input required placeholder="John Doe" value={form.customer} onChange={f('customer')} />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input placeholder="(512) 555-0100" value={form.phone} onChange={f('phone')} />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="customer@email.com" value={form.email} onChange={f('email')} />
            </div>
            <div className="form-group">
              <label>Vehicle of Interest</label>
              <input required placeholder="2024 Ford F-150" value={form.interest} onChange={f('interest')} />
            </div>
            <div className="form-group">
              <label>Lead Source</label>
              <select value={form.source} onChange={f('source')}>
                <option>Website</option>
                <option>Autotrader</option>
                <option>Phone</option>
                <option>Cars.com</option>
                <option>TrueCar</option>
                <option>Web Chat</option>
                <option>Walk-in</option>
              </select>
            </div>
            <div className="form-group">
              <label>Status</label>
              <select value={form.status} onChange={f('status')}>
                <option>Hot</option>
                <option>Warm</option>
                <option>Cold</option>
              </select>
            </div>
            <div className="form-group">
              <label>Assigned To</label>
              <input placeholder="Sales Agent Name" value={form.assignedTo} onChange={f('assignedTo')} />
            </div>
            <div className="form-group">
              <label>Score (0-100)</label>
              <input type="number" min="0" max="100" placeholder="70" value={form.score} onChange={f('score')} />
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-secondary" onClick={closeModal}>Cancel</button>
            <button type="submit" className="btn btn-primary">{editingId ? 'Save Changes' : 'Add Lead'}</button>
          </div>
        </form>
      </Modal>

      {/* Delete Confirm */}
      <Modal isOpen={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Delete Lead" width={400}>
        <div className="delete-confirm">
          <p>Are you sure you want to delete lead</p>
          <strong>{deleteTarget?.customer} ({deleteTarget?.id})?</strong>
        </div>
        <div className="form-actions">
          <button className="btn btn-secondary" onClick={() => setDeleteTarget(null)}>Cancel</button>
          <button className="btn btn-sm btn-danger" style={{ padding: '9px 18px' }} onClick={handleDelete}>Delete Lead</button>
        </div>
      </Modal>
    </div>
  );
}


