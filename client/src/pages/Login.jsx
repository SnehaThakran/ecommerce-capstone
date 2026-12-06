import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../services/api';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Enter a valid email';
    if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    setBusy(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name}`);
      navigate(location.state?.from?.pathname || (user.role === 'admin' ? '/admin' : '/'), { replace: true });
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  const input =
    'mt-1 w-full rounded-full border border-ink/15 bg-white/70 px-5 py-3 text-sm focus:border-forest focus:outline-none focus:ring-4 focus:ring-forest/10';

  return (
    <div className="fade-up mx-auto grid max-w-4xl overflow-hidden rounded-[2rem] border border-sand bg-white/60 md:grid-cols-2">
      <div className="hidden bg-forest p-12 text-cream md:flex md:flex-col md:justify-between">
        <p className="font-display text-2xl font-semibold">Shop<span className="italic text-clay">Easy</span></p>
        <div>
          <h2 className="font-display text-4xl font-semibold leading-tight">Good to see you again.</h2>
          <p className="mt-4 text-sm text-cream/70">Log in to see your cart, wishlist and orders.</p>
        </div>
        <p className="text-xs text-cream/50">Everyday things, beautifully chosen.</p>
      </div>

      <div className="p-8 md:p-12">
        <h1 className="font-display text-4xl font-semibold">Login</h1>
        <p className="mt-1 text-sm text-ink/55">Enter your details to continue.</p>
        <form onSubmit={submit} noValidate className="mt-8">
          <label className="block text-sm font-medium">
            Email
            <input className={input} type="email" placeholder="you@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          {errors.email && <p className="mt-1 text-sm text-clay">{errors.email}</p>}

          <label className="mt-4 block text-sm font-medium">
            Password
            <input className={input} type="password" placeholder="••••••" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {errors.password && <p className="mt-1 text-sm text-clay">{errors.password}</p>}

          <button disabled={busy}
            className="mt-8 w-full rounded-full bg-ink py-3.5 text-sm font-semibold text-cream transition hover:bg-forest disabled:opacity-60">
            {busy ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-ink/60">
          New here? <Link to="/register" className="font-semibold text-forest underline underline-offset-4">Create an account</Link>
        </p>
      </div>
    </div>
  );
}