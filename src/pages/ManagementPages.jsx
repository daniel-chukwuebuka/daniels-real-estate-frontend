import { useMemo, useState } from 'react';
import { Download, Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, Card, Empty, Field, Img, Modal, SearchBox, Select } from '../components/ui';
import { money, uid } from '../utils/format';

function CrudPage({ title, subtitle, collection, columns, fields, searchKeys }) {
  const { data, setData, notify } = useApp();
  const [query, setQuery] = useState(''); const [editing, setEditing] = useState(null);
  const rows = useMemo(() => data[collection].filter((r) => searchKeys.some((k) => String(r[k] || '').toLowerCase().includes(query.toLowerCase()))), [data, collection, query, searchKeys]);
  const save = (e) => {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.target).entries());
    fields.forEach((f) => { if (f.type === 'number') form[f.name] = Number(form[f.name]); });
    const record = { ...editing, ...form, id: editing?.id || uid() };
    setData({ ...data, [collection]: data[collection].some((r) => r.id === record.id) ? data[collection].map((r) => r.id === record.id ? record : r) : [record, ...data[collection]] });
    setEditing(null); notify(`${title.slice(0, -1)} saved.`);
  };
  const remove = (row) => { if (window.confirm('Delete this record?')) { setData({ ...data, [collection]: data[collection].filter((r) => r.id !== row.id) }); notify('Record deleted.'); } };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-brand">{title}</h1><p className="text-slate-500">{subtitle}</p></div>
        <button onClick={() => setEditing({})} className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white hover:bg-brand-light"><Plus size={18} /> Add</button>
      </div>
      <SearchBox value={query} onChange={setQuery} placeholder={`Search ${title.toLowerCase()}…`} />
      {rows.length === 0 ? <Empty /> : (
        <Card className="overflow-x-auto !p-0">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-brand text-white"><tr>{columns.map((c) => <th key={c.key} className="px-4 py-3 font-semibold">{c.label}</th>)}<th className="px-4 py-3">Actions</th></tr></thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="border-t hover:bg-brand-cream/60">
                  {columns.map((c) => <td key={c.key} className="px-4 py-3">{c.render ? c.render(row) : row[c.key]}</td>)}
                  <td className="px-4 py-3"><div className="flex gap-2">
                    <button onClick={() => setEditing(row)} aria-label="Edit" className="rounded-lg border p-2 hover:bg-white"><Pencil size={16} /></button>
                    <button onClick={() => remove(row)} aria-label="Delete" className="rounded-lg border p-2 text-red-600 hover:bg-red-50"><Trash2 size={16} /></button>
                  </div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      )}
      {editing && (
        <Modal title={`${editing.id ? 'Edit' : 'Add'} ${title.slice(0, -1).toLowerCase()}`} onClose={() => setEditing(null)}>
          <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
            {fields.map((f) => f.options ? (
              <Select key={f.name} label={f.label} name={f.name} defaultValue={editing[f.name] || f.options[0]}>{f.options.map((o) => <option key={o}>{o}</option>)}</Select>
            ) : (
              <Field key={f.name} label={f.label} name={f.name} type={f.type || 'text'} required={!f.optional} defaultValue={editing[f.name] ?? ''} />
            ))}
            <div className="flex gap-3 sm:col-span-2"><button className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white">Save</button><button type="button" onClick={() => setEditing(null)} className="rounded-xl border px-5 py-2.5 font-semibold">Cancel</button></div>
          </form>
        </Modal>
      )}
    </div>
  );
}

const person = (row) => <span className="flex items-center gap-3">{row.avatar && <Img src={row.avatar} alt={row.name} className="h-10 w-10 rounded-full object-cover" />}<span><b>{row.name}</b><br /><span className="text-slate-500">{row.email}</span></span></span>;

export const TenantsPage = () => <CrudPage title="Tenants" subtitle="Profiles, property assignments, leases and tenancy history." collection="tenants" searchKeys={['name', 'property', 'email']}
  columns={[{ key: 'name', label: 'Tenant', render: person }, { key: 'phone', label: 'Phone' }, { key: 'property', label: 'Assigned property' }, { key: 'leaseStart', label: 'Lease start' }, { key: 'leaseEnd', label: 'Lease expiry' }, { key: 'rent', label: 'Rent', render: (r) => money(r.rent) }, { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> }]}
  fields={[{ name: 'name', label: 'Full name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'phone', label: 'Phone' }, { name: 'property', label: 'Assigned property' }, { name: 'leaseStart', label: 'Lease start', type: 'date' }, { name: 'leaseEnd', label: 'Lease expiry', type: 'date' }, { name: 'rent', label: 'Rent per year (₦)', type: 'number' }, { name: 'status', label: 'Status', options: ['Active', 'Notice given', 'Ended'] }]} />;

export const AgentsPage = () => <CrudPage title="Agents" subtitle="Agent profiles, assigned areas, listings and activity." collection="agents" searchKeys={['name', 'area', 'email']}
  columns={[{ key: 'name', label: 'Agent', render: person }, { key: 'phone', label: 'Phone' }, { key: 'area', label: 'Assigned area / properties' }, { key: 'listings', label: 'Listings' }, { key: 'sales', label: 'Completed deals' }]}
  fields={[{ name: 'name', label: 'Full name' }, { name: 'email', label: 'Email', type: 'email' }, { name: 'phone', label: 'Phone' }, { name: 'area', label: 'Assigned area / properties' }, { name: 'listings', label: 'Listings', type: 'number' }, { name: 'sales', label: 'Completed deals', type: 'number' }]} />;

export const PaymentsPage = () => {
  const { data, setData, notify } = useApp();
  const receipt = (p) => {
    const text = `Daniel’s Real Estate\nPayment Receipt\nTenant: ${p.tenant}\nProperty: ${p.property}\nAmount: ${money(p.amount)}\nStatus: ${p.status}\nDue date: ${p.due}\nMethod: ${p.method}`;
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], { type: 'text/plain' })); a.download = `receipt-${p.id}.txt`; a.click();
  };
  return <>
    <CrudPage title="Payments" subtitle="Rent records, due dates, overdue balances and lease renewal reminders." collection="payments" searchKeys={['tenant', 'property', 'status']}
      columns={[{ key: 'tenant', label: 'Tenant' }, { key: 'property', label: 'Property' }, { key: 'amount', label: 'Amount', render: (r) => money(r.amount) }, { key: 'due', label: 'Due date' }, { key: 'method', label: 'Method' }, { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> },
        { key: 'receipt', label: 'Receipt', render: (r) => <button onClick={() => receipt(r)} className="flex items-center gap-1 font-semibold text-brand"><Download size={15} /> Receipt</button> }]}
      fields={[{ name: 'tenant', label: 'Tenant' }, { name: 'property', label: 'Property' }, { name: 'amount', label: 'Amount (₦)', type: 'number' }, { name: 'due', label: 'Due date', type: 'date' }, { name: 'method', label: 'Method', options: ['Bank transfer', 'Card', 'Cash'] }, { name: 'status', label: 'Status', options: ['Paid', 'Pending', 'Overdue'] }]} />
    <Card className="mt-6"><h2 className="font-bold text-brand">Lease renewal reminders</h2>
      <ul className="mt-3 space-y-2 text-sm">{data.tenants.map((t) => <li key={t.id} className="flex flex-wrap justify-between gap-2 rounded-lg bg-brand-cream p-3"><span><b>{t.name}</b> — {t.property}</span><span>Lease ends {t.leaseEnd}</span>
        <button className="font-semibold text-brand" onClick={() => { setData({ ...data, notifications: [{ id: uid(), title: 'Renewal reminder sent', body: `Reminder sent to ${t.name}.`, type: 'Lease expiration', read: false, date: new Date().toISOString().slice(0, 10) }, ...data.notifications] }); notify(`Renewal reminder sent to ${t.name}.`); }}>Send reminder</button></li>)}</ul>
    </Card>
  </>;
};

export const MaintenancePage = () => <CrudPage title="Maintenance" subtitle="Requests, assignments, progress, photographs and costs." collection="maintenance" searchKeys={['title', 'property', 'status', 'assignee']}
  columns={[{ key: 'title', label: 'Request' }, { key: 'property', label: 'Property' }, { key: 'tenant', label: 'Tenant' }, { key: 'priority', label: 'Priority', render: (r) => <Badge value={r.priority} /> }, { key: 'status', label: 'Status', render: (r) => <Badge value={r.status} /> }, { key: 'assignee', label: 'Assigned to' }, { key: 'cost', label: 'Cost', render: (r) => money(r.cost) }, { key: 'date', label: 'Date' }]}
  fields={[{ name: 'title', label: 'Request title' }, { name: 'property', label: 'Property' }, { name: 'tenant', label: 'Tenant' }, { name: 'priority', label: 'Priority', options: ['Low', 'Medium', 'High'] }, { name: 'status', label: 'Status', options: ['Open', 'In progress', 'Completed'] }, { name: 'assignee', label: 'Assigned to' }, { name: 'cost', label: 'Cost (₦)', type: 'number' }, { name: 'date', label: 'Date', type: 'date' }]} />;

export function DocumentsPage() {
  const { data, setData, notify } = useApp();
  const [query, setQuery] = useState('');
  const rows = data.documents.filter((d) => `${d.name} ${d.category} ${d.property} ${d.tenant}`.toLowerCase().includes(query.toLowerCase()));
  const upload = (e) => {
    const file = e.target.files[0]; if (!file) return;
    setData({ ...data, documents: [{ id: uid(), name: file.name, category: 'Uploaded document', property: 'Unassigned', tenant: '-', date: new Date().toISOString().slice(0, 10) }, ...data.documents] });
    notify('Document uploaded to Daniel’s Real Estate.');
  };
  const download = (d) => {
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([`Daniel’s Real Estate\n${d.name}\n${d.category}\nProperty: ${d.property}\nTenant: ${d.tenant}`], { type: 'text/plain' })); a.download = d.name.replace(/\.pdf$/i, '.txt'); a.click();
  };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-brand">Documents</h1><p className="text-slate-500">Agreements, ownership documents, inspections and receipts, organised by property and tenant.</p></div>
        <label className="flex cursor-pointer items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white"><Upload size={18} /> Upload document<input type="file" className="hidden" onChange={upload} /></label>
      </div>
      <SearchBox value={query} onChange={setQuery} placeholder="Search documents, property, tenant…" />
      {rows.length === 0 ? <Empty /> : <section className="grid gap-4 md:grid-cols-2">
        {rows.map((d) => <Card key={d.id}><p className="font-bold">{d.name}</p><p className="mt-1 text-sm text-slate-500">{d.category} · {d.date}</p><p className="mt-2 text-sm">Property: <b>{d.property}</b><br />Tenant: <b>{d.tenant}</b></p>
          <div className="mt-4 flex gap-2"><button onClick={() => download(d)} className="flex items-center gap-1 rounded-lg bg-brand px-3 py-2 text-sm font-semibold text-white"><Download size={15} /> Download</button>
          <button onClick={() => { if (window.confirm('Delete this document?')) setData({ ...data, documents: data.documents.filter((x) => x.id !== d.id) }); }} className="rounded-lg border px-3 py-2 text-sm font-semibold text-red-600">Delete</button></div></Card>)}
      </section>}
    </div>
  );
}
