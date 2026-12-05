import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

const FREE_SHIPPING_ABOVE = 999;
const SHIPPING_FEE = 49;
const TAX_RATE = 0.05;

const emptyAddress = { fullName: '', phone: '', street: '', city: '', state: '', pincode: '' };

export default function Checkout() {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [addresses, setAddresses] = useState([]);
  const [selected, setSelected] = useState('');
  const [form, setForm] = useState(emptyAddress);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    Promise.all([api.get('/cart'), api.get('/addresses')])
      .then(([c, a]) => {
        setCart(c.data.cart);
        setAddresses(a.data.addresses);
        if (a.data.addresses.length) setSelected(a.data.addresses[0]._id);
      })
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  const validate = () => {
    const e = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!/^\d{10}$/.test(form.phone)) e.phone = 'Phone must be 10 digits';
    if (!form.street.trim()) e.street = 'Street is required';
    if (!form.city.trim()) e.city = 'City is required';
    if (!form.state.trim()) e.state = 'State is required';
    if (!/^\d{6}$/.test(form.pincode)) e.pincode = 'Pincode must be 6 digits';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const addAddress = async (ev) => {
    ev.preventDefault();
    if (!validate()) return;
    try {
      const { data } = await api.post('/addresses', form);
      setAddresses(data.addresses);
      setSelected(data.addresses[data.addresses.length - 1]._id);
      setForm(emptyAddress);
      toast.success('Address saved');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const placeOrder = async () => {
    if (!selected) return toast.error('Please select or add a delivery address');
    setBusy(true);
    try {
      const { data } = await api.post('/orders', { addressId: selected });
      toast.success('Order placed. Please complete payment.');
      navigate(`/payment/${data.order._id}`);
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loader />;

  if (!cart || cart.items.length === 0) {
    return (
      <EmptyState message="Your cart is empty.">
        <Link to="/products" className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-white">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  const subtotal = cart.subtotal;
  const shipping = subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_FEE;
  const tax = Math.round(subtotal * TAX_RATE);
  const total = subtotal + shipping + tax;

  const input = 'mt-1 w-full rounded border px-3 py-2 text-sm';
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value });

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2">
        <h1 className="mb-4 text-2xl font-bold">Checkout</h1>

        <h2 className="mb-2 font-semibold">Delivery address</h2>
        {addresses.length === 0 && <p className="mb-2 text-sm text-gray-500">No saved address. Add one below.</p>}
        <div className="space-y-2">
          {addresses.map((a) => (
            <label key={a._id} className="flex cursor-pointer gap-3 rounded-lg bg-white p-3 shadow">
              <input type="radio" name="address" checked={selected === a._id} onChange={() => setSelected(a._id)} />
              <span className="text-sm">
                <b>{a.fullName}</b> ({a.phone})<br />
                {a.street}, {a.city}, {a.state} - {a.pincode}
              </span>
            </label>
          ))}
        </div>

        <h2 className="mb-2 mt-6 font-semibold">Add a new address</h2>
        <form onSubmit={addAddress} noValidate className="grid gap-3 rounded-lg bg-white p-4 shadow sm:grid-cols-2">
          {[
            ['fullName', 'Full name'],
            ['phone', 'Phone (10 digits)'],
            ['street', 'Street'],
            ['city', 'City'],
            ['state', 'State'],
            ['pincode', 'Pincode (6 digits)'],
          ].map(([key, label]) => (
            <label key={key} className="text-sm">
              {label}
              <input className={input} value={form[key]} onChange={set(key)} />
              {errors[key] && <span className="text-xs text-red-600">{errors[key]}</span>}
            </label>
          ))}
          <button className="rounded border bg-white px-4 py-2 text-sm sm:col-span-2">Save address</button>
        </form>
      </div>

      <div className="h-fit rounded-lg bg-white p-4 shadow">
        <h2 className="mb-3 font-semibold">Order summary</h2>
        {cart.items.map((i) => (
          <div key={i._id} className="flex justify-between text-sm">
            <span>{i.product.name} x {i.quantity}</span>
            <span>₹{i.product.price * i.quantity}</span>
          </div>
        ))}
        <hr className="my-3" />
        <div className="flex justify-between text-sm"><span>Subtotal</span><span>₹{subtotal}</span></div>
        <div className="flex justify-between text-sm"><span>Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
        <div className="flex justify-between text-sm"><span>Tax (5%)</span><span>₹{tax}</span></div>
        <div className="mt-2 flex justify-between font-bold"><span>Total</span><span>₹{total}</span></div>
        <button onClick={placeOrder} disabled={busy}
          className="mt-4 w-full rounded bg-indigo-600 py-2 text-white hover:bg-indigo-700 disabled:opacity-60">
          {busy ? 'Placing order...' : 'Place order'}
        </button>
        <p className="mt-2 text-xs text-gray-500">Final totals are calculated on the server.</p>
      </div>
    </div>
  );
}