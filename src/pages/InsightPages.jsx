import { useState } from 'react';
import { Bell, CheckCheck, ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { revenue, peopleImages } from '../assets/data';
import { Card, Field, Img, Select } from '../components/ui';
import { money } from '../utils/format';

export function ReportsPage() {
  const { data } = useApp();
  const collected = data.payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const outstanding = data.payments.filter((p) => p.status !== 'Paid').reduce((s, p) => s + p.amount, 0);
  const maintenance = data.maintenance.reduce((s, m) => s + m.cost, 0);
  const occupancy = Math.round(data.properties.filter((p) => p.status === 'Occupied').length / Math.max(data.properties.length, 1) * 100);
  const cards = [['Rental income collected', money(collected)], ['Outstanding rent', money(outstanding)], ['Occupancy rate', `${occupancy}%`], ['Maintenance expenses', money(maintenance)], ['Active tenants', data.tenants.filter((t) => t.status === 'Active').length], ['Properties managed', data.properties.length]];
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold text-brand">Reports & Analytics</h1><p className="text-slate-500">Property performance for Daniel’s Real Estate.</p></div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{cards.map(([k, v]) => <Card key={k}><p className="text-sm text-slate-500">{k}</p><p className="mt-1 text-2xl font-bold text-brand">{v}</p></Card>)}</section>
      <Card><h2 className="text-lg font-bold text-brand">Rental income by month</h2>
        <div className="mt-6 flex h-52 items-end gap-3">{revenue.map((r) => <div key={r.month} className="flex flex-1 flex-col items-center gap-2"><span className="text-xs font-semibold">₦{r.value}m</span><div className="w-full rounded-t-xl bg-brand" style={{ height: `${r.value * 1.35}px` }} /><span className="text-xs text-slate-500">{r.month}</span></div>)}</div>
      </Card>
      <Card><h2 className="text-lg font-bold text-brand">Property performance</h2>
        <div className="mt-4 overflow-x-auto"><table className="min-w-full text-left text-sm"><thead><tr className="border-b"><th className="py-2">Property</th><th>Status</th><th>Annual rent</th><th>Agent</th></tr></thead>
        <tbody>{data.properties.map((p) => <tr key={p.id} className="border-b"><td className="py-3 font-semibold">{p.name}</td><td>{p.status}</td><td>{money(p.price)}</td><td>{p.agent}</td></tr>)}</tbody></table></div>
      </Card>
      <Card><h2 className="text-lg font-bold text-brand">Tenant activity</h2>
        <ul className="mt-4 space-y-3">{data.tenants.map((t) => <li key={t.id} className="flex items-center gap-3"><Img src={t.avatar} alt={t.name} className="h-11 w-11 rounded-full object-cover" /><p className="text-sm"><b>{t.name}</b> · {t.property} · {t.status} · lease ends {t.leaseEnd}</p></li>)}</ul>
      </Card>
    </div>
  );
}

export function NotificationsPage() {
  const { data, setData, notify } = useApp();
  const markAll = () => { setData({ ...data, notifications: data.notifications.map((n) => ({ ...n, read: true })) }); notify('All notifications marked as read.'); };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-brand">Notifications</h1><p className="text-slate-500">Rent due dates, overdue payments, leases, maintenance and new tenants.</p></div>
        <button onClick={markAll} className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white"><CheckCheck size={18} /> Mark all read</button>
      </div>
      <section className="space-y-3">
        {data.notifications.map((n) => (
          <Card key={n.id} className={`flex gap-4 ${n.read ? 'opacity-75' : 'border-brand-gold'}`}>
            <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-brand-cream text-brand"><Bell size={19} /></div>
            <div className="flex-1"><div className="flex flex-wrap justify-between gap-2"><p className="font-bold">{n.title}</p><span className="text-xs text-slate-400">{n.date}</span></div>
            <p className="mt-1 text-sm text-slate-600">{n.body}</p><p className="mt-2 text-xs font-semibold uppercase tracking-wide text-brand">{n.type}</p></div>
            {!n.read && <button className="self-start text-sm font-semibold text-brand" onClick={() => setData({ ...data, notifications: data.notifications.map((x) => x.id === n.id ? { ...x, read: true } : x) })}>Mark read</button>}
          </Card>
        ))}
      </section>
    </div>
  );
}

export function SettingsPage() {
  const { user, setUser, notify } = useApp();
  const [form, setForm] = useState({ name: user?.name || 'Daniel Chukwuebuka', email: user?.email || 'daniel@danielsrealestate.com', company: 'Daniel’s Real Estate', role: user?.role || 'Property Manager' });
  const [prefs, setPrefs] = useState({ rent: true, lease: true, maintenance: true, marketing: false });
  const save = (e) => { e.preventDefault(); setUser({ ...user, ...form }); notify('Settings saved for Daniel’s Real Estate.'); };
  return (
    <div className="space-y-6">
      <div><h1 className="text-3xl font-bold text-brand">Settings & User Management</h1><p className="text-slate-500">Profile, company, roles, permissions and notification preferences.</p></div>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center gap-4"><Img src={peopleImages[0]} alt="Daniel Chukwuebuka profile" className="h-20 w-20 rounded-2xl object-cover" />
          <div><h2 className="text-xl font-bold text-brand">{form.name}</h2><p className="text-slate-500">{form.role} · Daniel’s Real Estate</p></div></div>
          <form onSubmit={save} className="mt-6 grid gap-4">
            <Field label="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
            <Field label="Email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
            <Field label="Company information" value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} />
            <Select label="User role" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>{['Property Manager', 'Landlord', 'Agent', 'Tenant', 'Admin'].map((r) => <option key={r}>{r}</option>)}</Select>
            <button className="rounded-xl bg-brand py-2.5 font-semibold text-white">Save profile & account settings</button>
          </form>
        </Card>
        <div className="space-y-6">
          <Card><h2 className="flex items-center gap-2 text-lg font-bold text-brand"><ShieldCheck /> Roles & permissions</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {[['Admin', 'Full access to properties, finance, users and settings'], ['Property Manager', 'Properties, tenants, payments, maintenance, documents'], ['Agent', 'Assigned listings, tenants and maintenance updates'], ['Tenant', 'Own lease, payments, documents and maintenance requests']].map(([r, d]) => (
                <li key={r} className="rounded-xl bg-brand-cream p-3"><b>{r}</b><br /><span className="text-slate-600">{d}</span></li>
              ))}
            </ul></Card>
          <Card><h2 className="text-lg font-bold text-brand">Notification preferences</h2>
            <div className="mt-4 space-y-3">
              {[['rent', 'Rent due and overdue alerts'], ['lease', 'Lease expiration reminders'], ['maintenance', 'Maintenance updates'], ['marketing', 'New property announcements']].map(([key, label]) => (
                <label key={key} className="flex items-center justify-between rounded-xl bg-brand-cream p-3 text-sm font-medium">{label}
                  <input type="checkbox" className="h-5 w-5 accent-emerald-900" checked={prefs[key]} onChange={(e) => setPrefs({ ...prefs, [key]: e.target.checked })} /></label>
              ))}
            </div>
            <button onClick={() => notify('Notification preferences saved.')} className="mt-4 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white">Save preferences</button>
          </Card>
        </div>
      </div>
    </div>
  );
}
