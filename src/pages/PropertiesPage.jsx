import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { Bath, BedDouble, MapPin, Pencil, Plus, Ruler, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Badge, Card, Empty, Field, Img, Modal, SearchBox, Select } from '../components/ui';
import { money, uid } from '../utils/format';

const blank = { name: '', type: 'Apartment', location: '', address: '', description: '', price: '', bedrooms: 1, bathrooms: 1, size: '', status: 'Available', owner: '', agent: '', images: [] };

export function PropertyForm({ initial, onSave, onClose }) {
  const [form, setForm] = useState({ ...blank, ...initial });
  const set = (k, v) => setForm({ ...form, [k]: v });
  const onPhotos = (e) => {
    const urls = [...e.target.files].map((f) => URL.createObjectURL(f));
    set('images', [...(form.images || []), ...urls]);
  };
  const submit = (e) => { e.preventDefault(); onSave({ ...form, id: form.id || uid(), price: Number(form.price), bedrooms: Number(form.bedrooms), bathrooms: Number(form.bathrooms), size: Number(form.size), images: form.images?.length ? form.images : ['https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'] }); };
  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      <Field label="Property name" required value={form.name} onChange={(e) => set('name', e.target.value)} />
      <Select label="Property type" value={form.type} onChange={(e) => set('type', e.target.value)}>{['Apartment', 'Duplex', 'Terrace', 'Villa', 'Commercial', 'Land'].map((t) => <option key={t}>{t}</option>)}</Select>
      <Field label="Location" required value={form.location} onChange={(e) => set('location', e.target.value)} />
      <Field label="Address" required value={form.address} onChange={(e) => set('address', e.target.value)} />
      <Field label="Price / rent per year (₦)" type="number" min="0" required value={form.price} onChange={(e) => set('price', e.target.value)} />
      <Select label="Availability status" value={form.status} onChange={(e) => set('status', e.target.value)}>{['Available', 'Occupied', 'Maintenance'].map((s) => <option key={s}>{s}</option>)}</Select>
      <Field label="Bedrooms" type="number" min="0" value={form.bedrooms} onChange={(e) => set('bedrooms', e.target.value)} />
      <Field label="Bathrooms" type="number" min="0" value={form.bathrooms} onChange={(e) => set('bathrooms', e.target.value)} />
      <Field label="Size (sqm)" type="number" min="0" value={form.size} onChange={(e) => set('size', e.target.value)} />
      <Field label="Owner" value={form.owner} onChange={(e) => set('owner', e.target.value)} />
      <Field label="Assigned agent" value={form.agent} onChange={(e) => set('agent', e.target.value)} />
      <label className="block text-sm font-medium text-slate-700">Property photographs
        <input type="file" accept="image/*" multiple onChange={onPhotos} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5" />
      </label>
      <label className="block text-sm font-medium text-slate-700 sm:col-span-2">Description
        <textarea required rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 outline-none focus:border-brand" />
      </label>
      {form.images?.length > 0 && <div className="flex gap-2 sm:col-span-2">{form.images.map((src, i) => <Img key={i} src={src} alt={`Property photo ${i + 1}`} className="h-20 w-28 rounded-lg object-cover" />)}</div>}
      <div className="flex gap-3 sm:col-span-2">
        <button className="rounded-xl bg-brand px-5 py-2.5 font-semibold text-white hover:bg-brand-light">Save property</button>
        <button type="button" onClick={onClose} className="rounded-xl border px-5 py-2.5 font-semibold">Cancel</button>
      </div>
    </form>
  );
}

export default function PropertiesPage() {
  const { data, setData, notify } = useApp();
  const [query, setQuery] = useState(''); const [status, setStatus] = useState('All'); const [type, setType] = useState('All');
  const [sort, setSort] = useState('name'); const [editing, setEditing] = useState(null); const [page, setPage] = useState(1);
  const filtered = useMemo(() => data.properties
    .filter((p) => `${p.name} ${p.location} ${p.type}`.toLowerCase().includes(query.toLowerCase()))
    .filter((p) => status === 'All' || p.status === status)
    .filter((p) => type === 'All' || p.type === type)
    .sort((a, b) => sort === 'price' ? a.price - b.price : a.name.localeCompare(b.name)), [data, query, status, type, sort]);
  const perPage = 6; const pages = Math.max(1, Math.ceil(filtered.length / perPage));
  const shown = filtered.slice((page - 1) * perPage, page * perPage);
  const save = (property) => {
    setData({ ...data, properties: data.properties.some((p) => p.id === property.id) ? data.properties.map((p) => p.id === property.id ? property : p) : [property, ...data.properties] });
    setEditing(null); notify('Property saved at Daniel’s Real Estate.');
  };
  const remove = (p) => { if (window.confirm(`Delete ${p.name}?`)) { setData({ ...data, properties: data.properties.filter((x) => x.id !== p.id) }); notify('Property deleted.'); } };
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold text-brand">Properties</h1><p className="text-slate-500">Manage every listing at Daniel’s Real Estate.</p></div>
        <button onClick={() => setEditing({})} className="flex items-center gap-2 rounded-xl bg-brand px-4 py-2.5 font-semibold text-white hover:bg-brand-light"><Plus size={18} /> Add property</button>
      </div>
      <div className="flex flex-wrap gap-3">
        <SearchBox value={query} onChange={setQuery} placeholder="Search name, location, type…" />
        <select aria-label="Filter by status" className="rounded-xl border bg-white px-3 py-2.5" value={status} onChange={(e) => setStatus(e.target.value)}>{['All', 'Available', 'Occupied', 'Maintenance'].map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Filter by type" className="rounded-xl border bg-white px-3 py-2.5" value={type} onChange={(e) => setType(e.target.value)}>{['All', 'Apartment', 'Duplex', 'Terrace', 'Villa', 'Commercial', 'Land'].map((s) => <option key={s}>{s}</option>)}</select>
        <select aria-label="Sort" className="rounded-xl border bg-white px-3 py-2.5" value={sort} onChange={(e) => setSort(e.target.value)}><option value="name">Sort by name</option><option value="price">Sort by price</option></select>
      </div>
      {shown.length === 0 ? <Empty text="No properties match your search." /> : (
        <section className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p) => (
            <Card key={p.id} className="overflow-hidden !p-0">
              <Link to={`/properties/${p.id}`}><Img src={p.images[0]} alt={p.name} className="h-52 w-full object-cover transition duration-300 hover:scale-105" /></Link>
              <div className="p-5">
                <div className="flex items-start justify-between gap-2"><h2 className="font-bold text-slate-900">{p.name}</h2><Badge value={p.status} /></div>
                <p className="mt-1 flex items-center gap-1 text-sm text-slate-500"><MapPin size={15} />{p.location}</p>
                <p className="mt-3 text-lg font-bold text-brand">{money(p.price)}<span className="text-sm font-medium text-slate-500"> / year</span></p>
                <div className="mt-3 flex gap-4 text-sm text-slate-600"><span className="flex items-center gap-1"><BedDouble size={16} />{p.bedrooms} beds</span><span className="flex items-center gap-1"><Bath size={16} />{p.bathrooms} baths</span><span className="flex items-center gap-1"><Ruler size={16} />{p.size} sqm</span></div>
                <div className="mt-4 flex gap-2">
                  <Link to={`/properties/${p.id}`} className="flex-1 rounded-lg bg-brand py-2 text-center text-sm font-semibold text-white">View details</Link>
                  <button onClick={() => setEditing(p)} aria-label={`Edit ${p.name}`} className="rounded-lg border p-2 hover:bg-slate-50"><Pencil size={17} /></button>
                  <button onClick={() => remove(p)} aria-label={`Delete ${p.name}`} className="rounded-lg border p-2 text-red-600 hover:bg-red-50"><Trash2 size={17} /></button>
                </div>
              </div>
            </Card>
          ))}
        </section>
      )}
      <div className="flex items-center justify-center gap-3">
        <button disabled={page <= 1} onClick={() => setPage(page - 1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Previous</button>
        <span className="text-sm text-slate-500">Page {page} of {pages}</span>
        <button disabled={page >= pages} onClick={() => setPage(page + 1)} className="rounded-lg border bg-white px-4 py-2 disabled:opacity-40">Next</button>
      </div>
      {editing && <Modal title={editing.id ? 'Edit property' : 'Add property'} onClose={() => setEditing(null)}><PropertyForm initial={editing} onSave={save} onClose={() => setEditing(null)} /></Modal>}
    </div>
  );
}

export function PropertyDetailsPage() {
  const { id } = useParams(); const { data, setData, notify } = useApp(); const navigate = useNavigate();
  const property = data.properties.find((p) => p.id === id);
  const [active, setActive] = useState(0); const [editing, setEditing] = useState(false);
  if (!property) return <Empty text="Property not found." />;
  const save = (updated) => { setData({ ...data, properties: data.properties.map((p) => p.id === id ? updated : p) }); setEditing(false); notify('Property updated.'); };
  return (
    <div className="space-y-6">
      <button onClick={() => navigate('/properties')} className="font-semibold text-brand">← Back to properties</button>
      <Card className="overflow-hidden !p-0">
        <Img src={property.images[active]} alt={property.name} className="h-[420px] w-full object-cover" />
        <div className="flex gap-3 overflow-x-auto p-4">
          {property.images.map((src, i) => <button key={i} onClick={() => setActive(i)} className={i === active ? 'ring-2 ring-brand rounded-lg' : ''}><Img src={src} alt={`${property.name} photo ${i + 1}`} className="h-20 w-28 rounded-lg object-cover" /></button>)}
        </div>
        <div className="p-6 pt-2">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div><h1 className="text-3xl font-bold text-brand">{property.name}</h1><p className="mt-1 text-slate-500">{property.address}, {property.location}</p></div>
            <Badge value={property.status} />
          </div>
          <p className="mt-4 text-2xl font-bold text-brand">{money(property.price)} / year</p>
          <p className="mt-4 leading-relaxed text-slate-600">{property.description}</p>
          <dl className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[['Type', property.type], ['Bedrooms', property.bedrooms], ['Bathrooms', property.bathrooms], ['Size', `${property.size} sqm`], ['Owner', property.owner], ['Agent', property.agent], ['Availability', property.status], ['Managed by', 'Daniel’s Real Estate']].map(([k, v]) => (
              <div key={k} className="rounded-xl bg-brand-cream p-4"><dt className="text-xs uppercase tracking-wide text-slate-500">{k}</dt><dd className="mt-1 font-semibold">{v}</dd></div>
            ))}
          </dl>
          <button onClick={() => setEditing(true)} className="mt-6 rounded-xl bg-brand px-5 py-2.5 font-semibold text-white">Edit property</button>
        </div>
      </Card>
      {editing && <Modal title="Edit property" onClose={() => setEditing(false)}><PropertyForm initial={property} onSave={save} onClose={() => setEditing(false)} /></Modal>}
    </div>
  );
}
