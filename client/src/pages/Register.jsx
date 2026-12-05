import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { errMsg } from '../services/api';

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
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
      await register(form.name.trim(), form.email, form.password);
      toast.success('Account created');
      navigate('/');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setBusy(false);
    }
  };

  const input = 'mt-1 w-full rounded border px-3 py-2 focus:border-indigo-500 focus:outline-none';

  return (
    <div className="mx-auto mt-10 max-w-md rounded-lg bg-white p-6 shadow">
      <h1 className="mb-4 text-2xl font-bold">Create account</h1>
      <form onSubmit={submit} noValidate>
        <label className="block text-sm">
          Name
          <input className={input} value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
        </label>
        {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}

        <label className="mt-3 block text-sm">
          Email
          <input className={input} type="email" value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
        </label>
        {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}

        <label className="mt-3 block text-sm">
          Password
          <input className={input} type="password" value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
        </label>
        {errors.password && <p className="text-sm text-red-600">{errors.password}</p>}

        <button disabled={busy}
          className="mt-5 w-full rounded bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-60">
          {busy ? 'Creating...' : 'Register'}
        </button>
      </form>
      <p className="mt-4 text-sm text-gray-600">
        Already registered? <Link to="/login" className="text-indigo-600">Login</Link>
      </p>
    </div>
  );
}