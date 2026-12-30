import { Building2, Search, X } from 'lucide-react';

export const Logo = ({ light = false }) => (
  <div className="flex items-center gap-3">
    <div className="grid h-11 w-11 place-items-center rounded-xl bg-brand-gold text-brand shadow"><Building2 size={24} /></div>
    <div className="leading-tight">
      <p className={`font-serif text-lg font-bold ${light ? 'text-white' : 'text-brand'}`}>Daniel’s Real Estate</p>
      <p className={`text-[11px] uppercase tracking-[0.22em] ${light ? 'text-white/70' : 'text-slate-500'}`}>Property Management</p>
    </div>
  </div>
);

export const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-md ${className}`}>{children}</div>
);

export const Badge = ({ value }) => {
  const tones = { Available: 'bg-emerald-100 text-emerald-800', Occupied: 'bg-blue-100 text-blue-800', Maintenance: 'bg-amber-100 text-amber-800', Paid: 'bg-emerald-100 text-emerald-800', Pending: 'bg-amber-100 text-amber-800', Overdue: 'bg-red-100 text-red-800', Active: 'bg-emerald-100 text-emerald-800', Open: 'bg-red-100 text-red-800', 'In progress': 'bg-blue-100 text-blue-800', Completed: 'bg-emerald-100 text-emerald-800', High: 'bg-red-100 text-red-800', Medium: 'bg-amber-100 text-amber-800', Low: 'bg-slate-100 text-slate-700' };
  return <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${tones[value] || 'bg-slate-100 text-slate-700'}`}>{value}</span>;
};

export const SearchBox = ({ value, onChange, placeholder = 'Search…' }) => (
  <label className="flex min-w-56 items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
    <Search size={17} className="text-slate-400" />
    <input className="w-full outline-none" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
  </label>
);

export const Field = ({ label, ...props }) => (
  <label className="block text-sm font-medium text-slate-700">{label}
    <input {...props} className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5 font-normal outline-none focus:border-brand focus:ring-2 focus:ring-brand/20" />
  </label>
);

export const Select = ({ label, children, ...props }) => (
  <label className="block text-sm font-medium text-slate-700">{label}
    <select {...props} className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 font-normal outline-none focus:border-brand">{children}</select>
  </label>
);

export const Modal = ({ title, onClose, children }) => (
  <div className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4" role="dialog" aria-modal="true">
    <div className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xl font-bold text-brand">{title}</h3>
        <button onClick={onClose} aria-label="Close" className="rounded-full p-2 hover:bg-slate-100"><X size={20} /></button>
      </div>
      {children}
    </div>
  </div>
);

export const Empty = ({ text = 'Nothing here yet.' }) => (
  <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center text-slate-500">{text}</div>
);

export const Img = ({ src, alt, className = '' }) => (
  <img src={src} alt={alt} loading="lazy" className={className}
    onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=1200&q=80'; }} />
);
