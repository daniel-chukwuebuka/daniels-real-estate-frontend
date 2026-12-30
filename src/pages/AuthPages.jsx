import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Field, Img, Logo } from '../components/ui';
import { propertyImages } from '../assets/data';
import api, { apiError } from '../services/api';

function Shell({ title, subtitle, children }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden lg:block">
        <Img src={propertyImages[2]} alt="Luxury home managed by Daniel’s Real Estate" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand via-brand/40 to-transparent" />
        <div className="absolute bottom-10 left-10 right-10 text-white">
          <Logo light />
          <h1 className="mt-6 font-serif text-5xl font-bold leading-tight">Homes managed beautifully.</h1>
          <p className="mt-3 max-w-md text-white/85">Properties, tenants, rent, maintenance and documents — one premium workspace for Daniel’s Real Estate.</p>
        </div>
      </section>
      <section className="flex items-center justify-center bg-brand-cream p-6">
        <div className="w-full max-w-md rounded-3xl bg-white p-8 shadow-xl">
          <Logo />
          <h2 className="mt-8 text-3xl font-bold text-brand">{title}</h2>
          <p className="mt-2 text-slate-500">{subtitle}</p>
          {children}
          <p className="mt-8 text-center text-xs text-slate-400">© Daniel’s Real Estate</p>
        </div>
      </section>
    </div>
  );
}

export function LoginPage() {
  const { setUser, notify } = useApp(); const navigate = useNavigate();
  const [form, setForm] = useState({ email: 'daniel@danielsrealestate.com', password: '' });
  const [error, setError] = useState(''); const [loading, setLoading] = useState(false);
  const submit = async (e) => {
    e.preventDefault();
    if (!form.email.includes('@') || form.password.length < 6) return setError('Enter a valid email and your password.');
    setLoading(true); setError('');
    try {
      const { data } = await api.post('/auth/login', form);
      localStorage.setItem('dre_token', data.access_token);
      localStorage.setItem('dre_refresh_token', data.refresh_token);
      const me = await api.get('/auth/me');
      setUser({ name: me.data.full_name, email: me.data.email, role: me.data.role });
      notify('Welcome back to Daniel’s Real Estate.');
      navigate('/dashboard');
    } catch (err) {
      setError(apiError(err, 'Login failed. Is the backend running on port 8000?'));
    } finally { setLoading(false); }
  };
  return <Shell title="Welcome back" subtitle="Sign in to Daniel’s Real Estate with your registered account.">
    <form onSubmit={submit} className="mt-6 space-y-4">
      <Field label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Field label="Password" type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button className="w-full rounded-xl bg-brand py-3 font-semibold text-white hover:bg-brand-light" disabled={loading}>{loading ? 'Signing in…' : 'Sign in'}</button>
      <div className="flex justify-between text-sm"><Link className="font-semibold text-brand" to="/forgot-password">Forgot password?</Link><Link className="font-semibold text-brand" to="/register">Create account</Link></div>
    </form></Shell>;
}

export function RegisterPage() {
  const { setUser, notify } = useApp(); const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'Landlord' });
  const [error, setError] = useState('');
  const submit = async (e) => {
    e.preventDefault(); setError('');
    try {
      await api.post('/auth/register', { full_name: form.name, email: form.email, password: form.password, role: form.role === 'Agent' ? 'Real Estate Agent' : form.role });
      const { data } = await api.post('/auth/login', { email: form.email, password: form.password });
      localStorage.setItem('dre_token', data.access_token);
      localStorage.setItem('dre_refresh_token', data.refresh_token);
      setUser({ name: form.name, email: form.email, role: form.role });
      notify('Account created. Welcome to Daniel’s Real Estate.');
      navigate('/dashboard');
    } catch (err) { setError(apiError(err, 'Registration failed. Is the backend running?')); }
  };
  return <Shell title="Create your account" subtitle="Join Daniel’s Real Estate in under a minute.">
    <form onSubmit={submit} className="mt-6 space-y-4">
      <Field label="Full name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
      <Field label="Email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
      <Field label="Password" type="password" required minLength={8} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
      <label className="block text-sm font-medium text-slate-700">Role
        <select className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2.5" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
          {['Landlord', 'Property Manager', 'Agent', 'Tenant'].map((r) => <option key={r}>{r}</option>)}
        </select></label>
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button className="w-full rounded-xl bg-brand py-3 font-semibold text-white hover:bg-brand-light">Register</button>
      <p className="text-center text-sm">Already registered? <Link className="font-semibold text-brand" to="/login">Sign in</Link></p>
    </form></Shell>;
}

export function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  return <Shell title="Forgot password" subtitle="We will email you a secure reset link.">
    {sent ? <p className="mt-6 rounded-xl bg-emerald-50 p-4 text-emerald-800">If an account exists, a reset token has been emailed. Open the reset page to continue.</p> :
    <form className="mt-6 space-y-4" onSubmit={async (e) => { e.preventDefault(); try { await api.post('/auth/forgot-password', { email: new FormData(e.target).get('email') }); } catch {} setSent(true); }}>
      <Field label="Email" name="email" type="email" required /><button className="w-full rounded-xl bg-brand py-3 font-semibold text-white">Send reset link</button>
      <p className="text-center text-sm"><Link className="font-semibold text-brand" to="/reset-password">Open reset page</Link></p>
    </form>}</Shell>;
}

export function ResetPasswordPage() {
  const navigate = useNavigate(); const { notify } = useApp();
  const [pw, setPw] = useState(''); const [confirm, setConfirm] = useState(''); const [error, setError] = useState('');
  const [token, setToken] = useState('');
  const submit = async (e) => { e.preventDefault(); if (pw.length < 8 || pw !== confirm) return setError('Passwords must match and be at least 8 characters.');
    try { await api.post('/auth/reset-password', { token, new_password: pw }); notify('Password reset successful.'); navigate('/login'); }
    catch (err) { setError(apiError(err, 'Reset failed. Check the token from your email.')); } };
  return <Shell title="Reset password" subtitle="Choose a new password for Daniel’s Real Estate.">
    <form className="mt-6 space-y-4" onSubmit={submit}>
      <Field label="Reset token from email" required value={token} onChange={(e) => setToken(e.target.value)} />
      <Field label="New password" type="password" required value={pw} onChange={(e) => setPw(e.target.value)} />
      <Field label="Confirm password" type="password" required value={confirm} onChange={(e) => setConfirm(e.target.value)} />
      {error && <p className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
      <button className="w-full rounded-xl bg-brand py-3 font-semibold text-white">Reset password</button>
    </form></Shell>;
}
