const API_BASE = import.meta.env.VITE_API_URL || '';

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  let body = null;
  try {
    body = await res.json();
  } catch {
    body = null;
  }

  if (!res.ok) {
    const error = new Error(body?.error || 'Request failed');
    error.status = res.status;
    error.fieldErrors = body?.fieldErrors;
    throw error;
  }

  return body;
}

export const api = {
  submitLead: (data) => request('/api/leads', { method: 'POST', body: JSON.stringify(data) }),
  login: (data) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(data) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),
  me: () => request('/api/auth/me'),
  getLeads: (params) => request(`/api/admin/leads?${new URLSearchParams(params).toString()}`),
  updateLeadStatus: (id, status) =>
    request(`/api/admin/leads/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) }),
};
