import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/AuthContext';
import ConfirmModal from '../components/ConfirmModal';

const emptyAddress = { fullName: '', phone: '', street: '', city: '', state: '', pincode: '' };

export default function Profile() {
  const { user, setUser } = useAuth();
  const [profile, setProfile] = useState({ name: user.name, email: user.email });
  const [pw, setPw] = useState({ currentPassword: '', newPassword: '' });
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState(emptyAddress);
  const [errors, setErrors] = useState({});
  const [deleteId, setDeleteId] = useState(null);

  useEffect(() => {
    api.get('/addresses').then((r) => setAddresses(r.data.addresses)).catch(() => {});
  }, []);

  const saveProfile = async (e) => {
    e.preventDefault();
    if (!profile.name.trim() || !/^\S+@\S+\.\S+$/.test(profile.email)) {
      return toast.error('Enter a valid name and email');
    }
    try {
      const { data } = await api.put('/auth/profile', profile);
      setUser(data.user);
      toast.success('Profile updated');
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const changePassword = async (e) => {
    e.preventDefault();
    if (pw.newPassword.length < 6) return toast.error('New password must be at least 6 characters');
    try {
      await api.put('/auth/password', pw);
      setPw({ currentPassword: '', newPassword: '' });
      toast.success('Password updated');
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const validate = () => {
    const er = {};
    if (!form.fullName.trim()) er.fullName = 'Required';
    if (!/^\d{10}$/.test(form.phone)) er.phone = '10 digits';
    if (!form.street.trim()) er.street = 'Required';
    if (!form.city.trim()) er.city = 'Required';
    if (!form.state.trim()) er.state = 'Required';
    if (!/^\d{6}$/.test(form.pincode)) er.pincode = '6 digits';
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const addAddress = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    try {
      const { data } = await api.post('/addresses', form);
      setAddresses(data.addresses);
      setForm(emptyAddress);
      toast.success('Address added');
    } catch (err) {
      toast.error(errMsg(err));
    }
  };

  const removeAddress = async () => {
    try {
      const { data } = await api.delete(`/addresses/${deleteId}`);
      setAddresses(data.addresses);
      toast.success('Address deleted');
    } catch (err) {
      toast.error(errMsg(err));
    } finally {
      setDeleteId(null);
    }
  };

  const input = 'mt-1 w-full rounded border px-3 py-2 text-sm';

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div className="space-y-6">
        <form onSubmit={saveProfile} className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 font-semibold">Profile</h2>
          <label className="block text-sm">Name
            <input className={input} value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
          </label>
          <label className="mt-3 block text-sm">Email
            <input className={input} value={profile.email} onChange={(e) => setProfile({ ...profile, email: e.target.value })} />
          </label>
          <button className="mt-4 rounded bg-indigo-600 px-4 py-2 text-sm text-white">Save</button>
        </form>

        <form onSubmit={changePassword} className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 font-semibold">Change password</h2>
          <label className="block text-sm">Current password
            <input type="password" className={input} value={pw.currentPassword}
              onChange={(e) => setPw({ ...pw, currentPassword: e.target.value })} />
          </label>
          <label className="mt-3 block text-sm">New password
            <input type="password" className={input} value={pw.newPassword}
              onChange={(e) => setPw({ ...pw, newPassword: e.target.value })} />
          </label>
          <button className="mt-4 rounded bg-indigo-600 px-4 py-2 text-sm text-white">Update password</button>
        </form>
      </div>

      <div className="space-y-6">
        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 font-semibold">Saved addresses</h2>
          {addresses.length === 0 && <p className="text-sm text-gray-500">No saved addresses.</p>}
          {addresses.map((a) => (
            <div key={a._id} className="mb-2 flex items-start justify-between rounded border p-2 text-sm">
              <span><b>{a.fullName}</b> ({a.phone})<br />{a.street}, {a.city}, {a.state} - {a.pincode}</span>
              <button onClick={() => setDeleteId(a._id)} className="text-red-600">Delete</button>
            </div>
          ))}
        </div>

        <form onSubmit={addAddress} noValidate className="grid gap-3 rounded-lg bg-white p-4 shadow sm:grid-cols-2">
          <h2 className="font-semibold sm:col-span-2">Add address</h2>
          {[
            ['fullName', 'Full name'],
            ['phone', 'Phone'],
            ['street', 'Street'],
            ['city', 'City'],
            ['state', 'State'],
            ['pincode', 'Pincode'],
          ].map(([key, label]) => (
            <label key={key} className="text-sm">{label}
              <input className={input} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
              {errors[key] && <span className="text-xs text-red-600">{errors[key]}</span>}
            </label>
          ))}
          <button className="rounded bg-indigo-600 px-4 py-2 text-sm text-white sm:col-span-2">Add address</button>
        </form>
      </div>

      <ConfirmModal
        open={Boolean(deleteId)}
        title="Delete address?"
        message="This saved address will be removed."
        onConfirm={removeAddress}
        onCancel={() => setDeleteId(null)}
      />
    </div>
  );
}