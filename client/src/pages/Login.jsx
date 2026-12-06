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
    'mt-1 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm focus:border-indigo-500 focus:outline-none focus:ring-4 focus:ring-indigo-100';

  return (
    <div className="fade-up mx-auto mt-4 grid max-w-4xl overflow-hidden rounded-[2rem] bg-white shadow-2xl ring-1 ring-gray-100 md:grid-cols-2">
      <div className="hidden bg-gradient-to-br from-indigo-700 via-violet-600 to-fuchsia-600 p-10 text-white md:flex md:flex-col md:justify-center">
        <p className="text-5xl">🛍️</p>
        <h2 className="mt-4 text-3xl font-black">Welcome back!</h2>
        <p className="mt-3 text-indigo-100">Log in to see your cart, wishlist and orders.</p>
        <ul className="mt-6 space-y-2 text-sm text-indigo-100">
          <li>✓ Fast checkout</li>
          <li>✓ Track every order</li>
          <li>✓ Save your favourites</li>
        </ul>
      </div>

      <div className="p-8 md:p-10">
        <h1 className="text-3xl font-extrabold">Login</h1>
        <p className="mt-1 text-sm text-gray-500">Enter your details to continue.</p>
        <form onSubmit={submit} noValidate className="mt-6">
          <label className="block text-sm font-semibold">
            Email
            <input className={input} type="email" placeholder="you@example.com" value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </label>
          {errors.email && <p className="mt-1 text-sm text-red-600">{errors.email}</p>}

          <label className="mt-4 block text-sm font-semibold">
            Password
            <input className={input} type="password" placeholder="••••••" value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })} />
          </label>
          {errors.password && <p className="mt-1 text-sm text-red-600">{errors.password}</p>}

          <button disabled={busy}
            className="mt-6 w-full rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 py-3.5 font-bold text-white shadow-lg hover:opacity-90 disabled:opacity-60">
            {busy ? 'Signing in...' : 'Login'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-gray-600">
          New here? <Link to="/register" className="font-bold text-indigo-600">Create an account</Link>
        </p>
      </div>
    </div>
  );
}