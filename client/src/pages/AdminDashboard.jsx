import { useCallback, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api.js';

const STATUS_TABS = [
  { value: '', label: 'All' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'closed', label: 'Closed' },
];

const STATUS_STYLES = {
  new: 'bg-tertiary-container/10 text-tertiary border-tertiary/20',
  contacted: 'bg-secondary-container/20 text-secondary border-secondary/20',
  closed: 'bg-primary/10 text-primary border-primary/20',
};

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');
  const [leads, setLeads] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [adminEmail, setAdminEmail] = useState('');

  const loadLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const params = { page: 1, pageSize: 50 };
      if (search.trim()) params.search = search.trim();
      if (status) params.status = status;
      const data = await api.getLeads(params);
      setLeads(data.leads);
      setTotal(data.total);
    } catch (err) {
      if (err.status === 401) {
        navigate('/admin/login');
        return;
      }
      setError(err.message || 'Failed to load leads');
    } finally {
      setLoading(false);
    }
  }, [search, status, navigate]);

  useEffect(() => {
    api.me().then((me) => setAdminEmail(me.email)).catch(() => {});
  }, []);

  useEffect(() => {
    const timeout = setTimeout(loadLeads, 300);
    return () => clearTimeout(timeout);
  }, [loadLeads]);

  async function handleStatusChange(id, newStatus) {
    const prev = leads;
    setLeads((ls) => ls.map((l) => (l.id === id ? { ...l, status: newStatus } : l)));
    try {
      await api.updateLeadStatus(id, newStatus);
    } catch (err) {
      setLeads(prev);
      setError(err.message || 'Failed to update status');
    }
  }

  async function handleLogout() {
    await api.logout().catch(() => {});
    navigate('/admin/login');
  }

  return (
    <div className="bg-background text-on-background font-body-md min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-surface/85 backdrop-blur-md shadow-sm">
        <div className="flex justify-between items-center px-margin py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-primary text-3xl">leaderboard</span>
            <h1 className="text-headline-md font-bold text-primary tracking-tight">LeadDesk Mini</h1>
          </div>
          <div className="flex items-center gap-4">
            {adminEmail && <span className="hidden sm:inline text-body-md text-on-surface-variant">{adminEmail}</span>}
            <button
              onClick={handleLogout}
              className="text-label-lg text-on-surface-variant hover:text-primary transition-colors"
            >
              Log out
            </button>
          </div>
        </div>
      </header>

      <main className="pt-32 pb-xl px-margin max-w-7xl mx-auto">
        <section className="mb-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter">
            <div>
              <h2 className="text-display-lg text-primary mb-2">Leads</h2>
              <p className="text-on-surface-variant text-body-lg">
                {total} lead{total === 1 ? '' : 's'} in the pipeline
              </p>
            </div>
            <div className="relative group w-full md:w-auto">
              <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-outline group-focus-within:text-primary transition-colors">
                search
              </span>
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search by name or email…"
                className="pl-12 pr-4 py-3 bg-surface-container-low border border-outline-variant rounded-xl w-full sm:w-72 focus:ring-2 focus:ring-primary focus:border-primary transition-all"
              />
            </div>
          </div>

          <div className="mt-lg flex flex-wrap gap-3">
            {STATUS_TABS.map((tab) => (
              <button
                key={tab.value}
                onClick={() => setStatus(tab.value)}
                className={`px-6 py-2 rounded-full text-label-lg transition-colors ${
                  status === tab.value
                    ? 'bg-primary text-on-primary shadow-sm'
                    : 'bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </section>

        {error && <p className="text-error text-body-md mb-md">{error}</p>}

        {loading ? (
          <p className="text-on-surface-variant">Loading leads…</p>
        ) : leads.length === 0 ? (
          <div className="bg-surface-container-low rounded-[24px] p-xl text-center text-on-surface-variant">
            No leads match your filters yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter">
            {leads.map((lead) => (
              <div
                key={lead.id}
                className="bg-surface-container-lowest border border-outline-variant/30 rounded-[24px] p-8 shadow-[0_24px_48px_-12px_rgba(112,89,0,0.06)] hover:shadow-[0_32px_64px_-12px_rgba(112,89,0,0.12)] transition-all duration-500 flex flex-col"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 ring-4 ring-surface-container-low flex items-center justify-center text-primary text-headline-md font-bold">
                    {lead.name.charAt(0).toUpperCase()}
                  </div>
                  <select
                    value={lead.status}
                    onChange={(e) => handleStatusChange(lead.id, e.target.value)}
                    className={`status-pill uppercase tracking-wider text-[10px] font-bold px-3 py-1 rounded-full border cursor-pointer ${STATUS_STYLES[lead.status]}`}
                  >
                    <option value="new">New</option>
                    <option value="contacted">Contacted</option>
                    <option value="closed">Closed</option>
                  </select>
                </div>
                <h3 className="text-headline-md text-on-surface">{lead.name}</h3>
                <p className="text-on-surface-variant text-label-md mb-6 flex items-center gap-2 break-all">
                  <span className="material-symbols-outlined text-sm">mail</span>
                  {lead.email}
                </p>
                <p className="text-body-md text-on-surface-variant mb-6 line-clamp-3">{lead.message}</p>
                <div className="mt-auto pt-6 border-t border-outline-variant/20 flex justify-between items-center">
                  <div>
                    <p className="text-outline text-label-md uppercase tracking-widest">Budget</p>
                    <p className="text-headline-md font-bold text-primary">{lead.budgetRange}</p>
                  </div>
                  <p className="text-label-md text-outline">{new Date(lead.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
