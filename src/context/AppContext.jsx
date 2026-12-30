import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { seed } from '../assets/data';
import useLocalState from '../hooks/useLocalState';
import api, { apiError } from '../services/api';

const Ctx = createContext(null);
export const useApp = () => useContext(Ctx);

const parseList = (value) => {
  if (Array.isArray(value)) return value;
  try { return JSON.parse(value || '[]'); } catch { return []; }
};

const fromApi = {
  properties: (p) => ({ ...p, type: p.property_type, size: p.size_sqm, owner: p.owner_name || '', agent: p.agent_id ? `Agent #${p.agent_id}` : '', images: parseList(p.image_urls) }),
  tenants: (t) => ({ ...t, name: t.full_name, property: t.property || 'Unassigned', leaseStart: t.lease_start || '', leaseEnd: t.lease_end || '', rent: t.rent || 0 }),
  agents: (a) => ({ ...a, name: a.full_name, listings: a.listings || 0, sales: a.sales || 0 }),
  payments: (p) => ({ ...p, tenant: p.tenant_name, property: p.property_name, due: p.due_date }),
  maintenance: (m) => ({ ...m, property: m.property_name, tenant: m.tenant_name || '', date: (m.created_at || '').slice(0, 10) }),
  documents: (d) => ({ ...d, property: d.property_name || 'Unassigned', tenant: d.tenant_name || '-', date: (d.created_at || '').slice(0, 10) }),
  notifications: (n) => ({ ...n, read: n.is_read, date: (n.created_at || '').slice(0, 10) }),
};

const toApi = {
  properties: (p) => ({ name: p.name, property_type: p.type || p.property_type, location: p.location, address: p.address, description: p.description, price: Number(p.price), bedrooms: Number(p.bedrooms || 0), bathrooms: Number(p.bathrooms || 0), size_sqm: Number(p.size ?? p.size_sqm ?? 0), status: p.status, owner_name: p.owner || p.owner_name || null, agent_id: p.agent_id || null, image_urls: (p.images || []).filter((i) => !String(i).startsWith('blob:')) }),
  tenants: (t) => ({ full_name: t.name || t.full_name, email: t.email, phone: t.phone || null, status: t.status || 'Active' }),
  agents: (a) => ({ full_name: a.name || a.full_name, email: a.email, phone: a.phone || null, area: a.area || null, activity_notes: a.activity_notes || null }),
  payments: (p) => ({ lease_id: p.lease_id || null, tenant_name: p.tenant || p.tenant_name, property_name: p.property || p.property_name, amount: Number(p.amount), due_date: p.due || p.due_date, status: p.status, method: p.method || 'Bank transfer', provider: p.provider || null, transaction_reference: p.transaction_reference || null }),
  maintenance: (m) => ({ property_id: m.property_id || null, title: m.title, property_name: m.property || m.property_name, tenant_name: m.tenant || m.tenant_name || null, description: m.description || null, priority: m.priority || 'Medium', status: m.status || 'Open', assignee: m.assignee || null, cost: Number(m.cost || 0), attachment_urls: m.attachment_urls ? parseList(m.attachment_urls) : [] }),
};

const endpoints = { properties: '/properties', tenants: '/tenants', agents: '/agents', payments: '/payments', maintenance: '/maintenance' };

export function AppProvider({ children }) {
  const [user, setUser] = useLocalState('dre_user', null);
  const [data, setDataState] = useLocalState('dre_data_v2', seed);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState('');
  const dataRef = useRef(data);
  dataRef.current = data;

  const notify = useCallback((msg) => { setToast(msg); setTimeout(() => setToast(''), 3400); }, []);

  const refresh = useCallback(async () => {
    if (!localStorage.getItem('dre_token')) return false;
    setLoading(true);
    try {
      const [props, tenants, agents, payments, maintenance, documents, notifications, dashboard] = await Promise.all([
        api.get('/properties?page_size=100'), api.get('/tenants?page_size=100'), api.get('/agents?page_size=100'),
        api.get('/payments?page_size=100'), api.get('/maintenance?page_size=100'),
        api.get('/documents'), api.get('/notifications'), api.get('/reports/dashboard'),
      ]);
      const next = {
        properties: props.data.items.map(fromApi.properties),
        tenants: tenants.data.items.map(fromApi.tenants),
        agents: agents.data.items.map(fromApi.agents),
        payments: payments.data.items.map(fromApi.payments),
        maintenance: maintenance.data.items.map(fromApi.maintenance),
        documents: documents.data.map(fromApi.documents),
        notifications: notifications.data.map(fromApi.notifications),
      };
      // Keep demo seed visible only until the account has real records.
      const hasReal = Object.values(next).some((rows) => rows.length > 0);
      if (hasReal) setDataState(next);
      setStats(dashboard.data);
      return true;
    } catch (error) {
      if (error.response?.status !== 401) notify(apiError(error, 'Could not reach the Daniel’s Real Estate backend. Showing saved data.'));
      return false;
    } finally {
      setLoading(false);
    }
  }, [notify, setDataState]);

  useEffect(() => { if (user) refresh(); }, [user?.email]); // eslint-disable-line react-hooks/exhaustive-deps

  // Pages update local state through setData; sync the diff to the backend.
  const setData = useCallback((next) => {
    const prev = dataRef.current;
    setDataState(next);
    if (!localStorage.getItem('dre_token')) return;
    (async () => {
      try {
        for (const [collection, endpoint] of Object.entries(endpoints)) {
          const before = new Map((prev[collection] || []).map((r) => [String(r.id), r]));
          const after = new Map((next[collection] || []).map((r) => [String(r.id), r]));
          for (const [id, row] of after) {
            if (!before.has(id)) await api.post(endpoint, toApi[collection](row));
            else if (JSON.stringify(before.get(id)) !== JSON.stringify(row) && /^\d+$/.test(id)) {
              await api.put(`${endpoint}/${id}`, toApi[collection](row));
            }
          }
          for (const id of before.keys()) {
            if (!after.has(id) && /^\d+$/.test(id)) await api.delete(`${endpoint}/${id}`);
          }
        }
        const beforeDocs = new Set((prev.documents || []).map((d) => String(d.id)));
        for (const doc of next.documents || []) {
          if (!beforeDocs.has(String(doc.id))) {
            const form = new FormData();
            form.append('category', doc.category || 'Uploaded document');
            form.append('property_name', doc.property || 'Unassigned');
            form.append('tenant_name', doc.tenant || '-');
            form.append('file', new Blob([`Daniel’s Real Estate document: ${doc.name}`], { type: 'text/plain' }), doc.name);
            await api.post('/documents/upload', form);
          }
        }
        for (const id of beforeDocs) {
          if (!(next.documents || []).some((d) => String(d.id) === id) && /^\d+$/.test(id)) {
            await api.delete(`/documents/${id}`);
          }
        }
        for (const note of next.notifications || []) {
          const old = (prev.notifications || []).find((n) => String(n.id) === String(note.id));
          if (old && !old.read && note.read && /^\d+$/.test(String(note.id))) {
            await api.patch(`/notifications/${note.id}/read`);
          }
        }
        await refresh();
      } catch (error) {
        notify(apiError(error, 'Saved locally, but the backend sync failed.'));
      }
    })();
  }, [notify, refresh, setDataState]);

  const value = useMemo(
    () => ({ user, setUser, data, setData, stats, loading, refresh, toast, notify }),
    [user, data, stats, loading, refresh, toast, notify, setUser, setData],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
