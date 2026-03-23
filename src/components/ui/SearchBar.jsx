import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Car, Users, Wrench, BadgeDollarSign, Package, X } from 'lucide-react';
import { useData } from '../../context/DataContext';
import './SearchBar.css';

const PAGE_ICON = {
  vehicles: Car,
  leads: Users,
  service: Wrench,
  deals: BadgeDollarSign,
  parts: Package,
};

const PAGE_ROUTE = {
  vehicles: '/inventory',
  leads: '/leads',
  service: '/service',
  deals: '/sales',
  parts: '/parts',
};

const PAGE_COLOR = {
  vehicles: '#3b82f6',
  leads: '#ef4444',
  service: '#f59e0b',
  deals: '#10b981',
  parts: '#6366f1',
};

export default function GlobalSearch() {
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const { vehicles, leads, serviceOrders, deals, parts } = useData();
  const navigate = useNavigate();
  const inputRef = useRef(null);
  const containerRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handler = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Keyboard shortcut Ctrl+K
  useEffect(() => {
    const handler = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
      if (e.key === 'Escape') { setOpen(false); setQuery(''); }
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  const q = query.toLowerCase().trim();

  const results = q.length < 1 ? [] : [
    ...vehicles
      .filter(v => `${v.year} ${v.make} ${v.model} ${v.stock} ${v.vin} ${v.status}`.toLowerCase().includes(q))
      .slice(0, 3)
      .map(v => ({ type: 'vehicles', label: `${v.year} ${v.make} ${v.model}`, sub: `${v.stock} · ${v.status} · $${v.msrp?.toLocaleString()}`, id: v.id })),
    ...leads
      .filter(l => `${l.customer} ${l.interest} ${l.source} ${l.id}`.toLowerCase().includes(q))
      .slice(0, 3)
      .map(l => ({ type: 'leads', label: l.customer, sub: `${l.id} · ${l.interest} · ${l.status}`, id: l.id })),
    ...deals
      .filter(d => `${d.customer} ${d.vehicle} ${d.id}`.toLowerCase().includes(q))
      .slice(0, 2)
      .map(d => ({ type: 'deals', label: d.customer, sub: `${d.id} · ${d.vehicle} · ${d.stage}`, id: d.id })),
    ...serviceOrders
      .filter(s => `${s.customer} ${s.vehicle} ${s.id}`.toLowerCase().includes(q))
      .slice(0, 2)
      .map(s => ({ type: 'service', label: s.customer, sub: `${s.id} · ${s.vehicle} · ${s.status}`, id: s.id })),
    ...parts
      .filter(p => `${p.description} ${p.partNo} ${p.category}`.toLowerCase().includes(q))
      .slice(0, 2)
      .map(p => ({ type: 'parts', label: p.description, sub: `${p.partNo} · ${p.category} · ${p.status}`, id: p.partNo })),
  ];

  const handleSelect = (result) => {
    navigate(PAGE_ROUTE[result.type]);
    setOpen(false);
    setQuery('');
  };

  const handleClear = () => { setQuery(''); inputRef.current?.focus(); };

  return (
    <div className="global-search-wrap" ref={containerRef}>
      <div className={`global-search-bar ${open ? 'focused' : ''}`} onClick={() => { inputRef.current?.focus(); setOpen(true); }}>
        <Search size={14} className="gs-icon" />
        <input
          ref={inputRef}
          value={query}
          onChange={e => { setQuery(e.target.value); setOpen(true); }}
          placeholder="Search anything... (Ctrl+K)"
          onFocus={() => setOpen(true)}
          autoComplete="off"
        />
        {query && <button className="gs-clear" onClick={handleClear}><X size={12} /></button>}
        <span className="gs-shortcut">⌃K</span>
      </div>

      {open && (
        <div className="search-dropdown">
          {q.length === 0 && (
            <div className="search-empty">
              <Search size={20} style={{ opacity: 0.3 }} />
              <span>Start typing to search vehicles, leads, deals, parts…</span>
            </div>
          )}
          {q.length > 0 && results.length === 0 && (
            <div className="search-empty">
              <span>No results for "<strong>{query}</strong>"</span>
            </div>
          )}
          {results.length > 0 && (
            <>
              {['vehicles', 'leads', 'deals', 'service', 'parts'].map(type => {
                const group = results.filter(r => r.type === type);
                if (!group.length) return null;
                const Icon = PAGE_ICON[type];
                const color = PAGE_COLOR[type];
                const labels = { vehicles: 'Vehicles', leads: 'Leads', deals: 'Deals', service: 'Service Orders', parts: 'Parts' };
                return (
                  <div key={type} className="search-group">
                    <div className="search-group-label" style={{ color }}>
                      <Icon size={11} /> {labels[type]}
                    </div>
                    {group.map((result, i) => (
                      <button key={i} className="search-result-item" onClick={() => handleSelect(result)}>
                        <div className="search-result-icon" style={{ background: `${color}18`, color }}>
                          <Icon size={13} />
                        </div>
                        <div className="search-result-text">
                          <span className="search-result-label">{result.label}</span>
                          <span className="search-result-sub">{result.sub}</span>
                        </div>
                        <span className="search-result-arrow">→</span>
                      </button>
                    ))}
                  </div>
                );
              })}
              <div className="search-footer">
                <span>Press Enter to navigate</span>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

