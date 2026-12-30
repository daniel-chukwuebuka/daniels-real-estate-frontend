import { Link } from 'react-router-dom';
import { AlertTriangle, Building2, CheckCircle2, Clock, Home, Users, UserSquare2, Wallet, Wrench } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { revenue } from '../assets/data';
import { Badge, Card, Img } from '../components/ui';
import { money } from '../utils/format';

export default function DashboardPage() {
  const { data, user, stats, loading } = useApp();
  const available = data.properties.filter((p) => p.status === 'Available').length;
  const occupied = data.properties.filter((p) => p.status === 'Occupied').length;
  const pending = data.payments.filter((p) => p.status === 'Pending');
  const overdue = data.payments.filter((p) => p.status === 'Overdue');
  const income = data.payments.filter((p) => p.status === 'Paid').reduce((s, p) => s + p.amount, 0);
  const occupancy = Math.round((occupied / Math.max(data.properties.length, 1)) * 100);
  const cards = [
    ['Total properties', stats?.total_properties ?? data.properties.length, Building2], ['Available properties', stats?.available_properties ?? available, Home],
    ['Occupied properties', stats?.occupied_properties ?? occupied, CheckCircle2], ['Total tenants', stats?.total_tenants ?? data.tenants.length, Users],
    ['Total agents', stats?.total_agents ?? data.agents.length, UserSquare2], ['Rental income collected', money(stats?.rental_income_collected ?? income), Wallet],
    ['Pending payments', `${pending.length} · ${money(pending.reduce((s, p) => s + p.amount, 0))}`, Clock],
    ['Overdue payments', `${overdue.length} · ${money(overdue.reduce((s, p) => s + p.amount, 0))}`, AlertTriangle],
    ['Maintenance requests', stats?.maintenance_requests ?? data.maintenance.filter((m) => m.status !== 'Completed').length, Wrench],
  ];
  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-gold">Daniel’s Real Estate</p>
        <h1 className="mt-1 text-3xl font-bold text-brand">Good day, {user?.name?.split(' ')[0] || 'Daniel'}</h1>
        <p className="text-slate-500">Here is what is happening across your portfolio today.{loading ? ' Refreshing from backend…' : stats ? ' Live backend statistics connected.' : ''}</p>
      </div>
      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, value, Icon]) => (
          <Card key={label} className="flex items-center gap-4">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-brand-cream text-brand"><Icon /></div>
            <div><p className="text-sm text-slate-500">{label}</p><p className="text-xl font-bold text-slate-900">{value}</p></div>
          </Card>
        ))}
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="text-lg font-bold text-brand">Revenue trend</h2>
          <div className="mt-6 flex h-48 items-end gap-3">
            {revenue.map((r) => (
              <div key={r.month} className="flex flex-1 flex-col items-center gap-2">
                <span className="text-xs font-semibold text-brand">₦{r.value}m</span>
                <div className="w-full rounded-t-xl bg-gradient-to-t from-brand to-brand-light transition-all hover:opacity-80" style={{ height: `${r.value * 1.25}px` }} />
                <span className="text-xs text-slate-500">{r.month}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-brand">Property occupancy</h2>
          <div className="mt-6 flex items-center gap-6">
            <div className="grid h-36 w-36 shrink-0 place-items-center rounded-full" style={{ background: `conic-gradient(#0f3d2e ${occupancy}%, #e7dfcf ${occupancy}%)` }}>
              <div className="grid h-24 w-24 place-items-center rounded-full bg-white text-2xl font-bold text-brand">{occupancy}%</div>
            </div>
            <ul className="space-y-2 text-sm">
              <li>Occupied: <b>{occupied}</b></li><li>Available: <b>{available}</b></li>
              <li>Under maintenance: <b>{data.properties.filter((p) => p.status === 'Maintenance').length}</b></li>
            </ul>
          </div>
        </Card>
      </section>
      <section className="grid gap-6 lg:grid-cols-2">
        <Card>
          <div className="flex items-center justify-between"><h2 className="text-lg font-bold text-brand">Recent property listings</h2><Link className="text-sm font-semibold text-brand" to="/properties">View all</Link></div>
          <div className="mt-4 space-y-3">
            {data.properties.slice(0, 4).map((p) => (
              <Link key={p.id} to={`/properties/${p.id}`} className="flex items-center gap-3 rounded-xl p-2 hover:bg-brand-cream">
                <Img src={p.images[0]} alt={p.name} className="h-14 w-20 rounded-lg object-cover" />
                <div className="min-w-0 flex-1"><p className="truncate font-semibold">{p.name}</p><p className="text-sm text-slate-500">{p.location} · {money(p.price)}/yr</p></div>
                <Badge value={p.status} />
              </Link>
            ))}
          </div>
        </Card>
        <Card>
          <h2 className="text-lg font-bold text-brand">Recent activities</h2>
          <ul className="mt-4 space-y-3">
            {data.notifications.slice(0, 4).map((n) => (
              <li key={n.id} className="rounded-xl bg-brand-cream p-3"><p className="font-semibold">{n.title}</p><p className="text-sm text-slate-600">{n.body}</p><p className="mt-1 text-xs text-slate-400">{n.date}</p></li>
            ))}
            {data.tenants.slice(0, 2).map((t) => (
              <li key={t.id} className="flex items-center gap-3 rounded-xl p-2"><Img src={t.avatar} alt={t.name} className="h-10 w-10 rounded-full object-cover" /><p className="text-sm"><b>{t.name}</b> · {t.property} · lease ends {t.leaseEnd}</p></li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
