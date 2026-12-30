import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, Bell, Building2, FileText, LayoutDashboard, LogOut, Menu, Settings, Users, UserSquare2, Wallet, Wrench, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/ui';
import api from '../services/api';

const links = [
  ['/dashboard', 'Dashboard', LayoutDashboard], ['/properties', 'Properties', Building2],
  ['/tenants', 'Tenants', Users], ['/agents', 'Agents', UserSquare2],
  ['/payments', 'Rent & Payments', Wallet], ['/maintenance', 'Maintenance', Wrench],
  ['/documents', 'Documents', FileText], ['/reports', 'Reports', BarChart3],
  ['/notifications', 'Notifications', Bell], ['/settings', 'Settings', Settings],
];

export default function AppLayout() {
  const { user, setUser, data, toast, notify } = useApp();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const unread = data.notifications.filter((n) => !n.read).length;
  const logout = async () => {
    try { await api.post('/auth/logout', { refresh_token: localStorage.getItem('dre_refresh_token') || '' }); } catch {}
    localStorage.removeItem('dre_token'); localStorage.removeItem('dre_refresh_token');
    setUser(null); notify('Logged out securely.'); navigate('/login');
  };
  const nav = (
    <div className="flex h-full flex-col">
      <div className="p-5"><Logo light /></div>
      <nav className="flex-1 space-y-1 px-3">
        {links.filter(([to]) => user?.role !== 'Tenant' || ['/dashboard', '/properties', '/payments', '/maintenance', '/documents', '/notifications', '/settings'].includes(to)).map(([to, label, Icon]) => (
          <NavLink key={to} to={to} onClick={() => setOpen(false)}
            className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${isActive ? 'bg-white text-brand shadow' : 'text-white/85 hover:bg-white/10 hover:text-white'}`}>
            <Icon size={18} />{label}
            {label === 'Notifications' && unread > 0 && <span className="ml-auto rounded-full bg-brand-gold px-2 py-0.5 text-xs font-bold text-brand">{unread}</span>}
          </NavLink>
        ))}
      </nav>
      <div className="p-4">
        <div className="rounded-2xl bg-white/10 p-4 text-white">
          <p className="font-semibold">{user?.name || 'Daniel Chukwuebuka'}</p>
          <p className="text-xs text-white/70">{user?.role || 'Property Manager'}</p>
          <button onClick={logout} className="mt-3 flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-semibold text-brand hover:bg-brand-cream"><LogOut size={16} /> Secure logout</button>
        </div>
        <p className="mt-4 text-center text-[11px] text-white/60">© Daniel’s Real Estate</p>
      </div>
    </div>
  );
  return (
    <div className="min-h-screen bg-brand-cream lg:flex">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 bg-brand lg:block">{nav}</aside>
      {open && <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={() => setOpen(false)}><aside className="h-full w-72 bg-brand" onClick={(e) => e.stopPropagation()}>{nav}</aside></div>}
      <main className="min-w-0 flex-1">
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur sm:px-8">
          <button className="rounded-lg p-2 hover:bg-slate-100 lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
          <div className="lg:hidden"><Logo /></div>
          <p className="hidden font-semibold text-brand lg:block">Daniel’s Real Estate</p>
          <button onClick={() => navigate('/notifications')} className="relative rounded-full p-2 hover:bg-slate-100" aria-label="Notifications">
            <Bell />{unread > 0 && <span className="absolute right-1 top-1 h-2.5 w-2.5 rounded-full bg-red-500" />}
          </button>
        </header>
        <div className="mx-auto max-w-7xl p-4 sm:p-8"><Outlet /></div>
        <footer className="px-8 pb-8 text-center text-sm text-slate-500">Daniel’s Real Estate — premium property management for modern landlords and tenants.</footer>
      </main>
      {toast && <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-brand px-5 py-3 font-medium text-white shadow-xl">{toast}</div>}
    </div>
  );
}
