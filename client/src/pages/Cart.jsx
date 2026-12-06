import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';

export default function Cart() {
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [removeId, setRemoveId] = useState(null);

  const load = useCallback(() => {
    api
      .get('/cart')
      .then((r) => setCart(r.data.cart))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const changeQty = async (item, qty) => {
    if (qty < 1) return;
    try {
      const { data } = await api.put(`/cart/${item._id}`, { quantity: qty });
      setCart(data.cart);
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  const confirmRemove = async () => {
    try {
      const { data } = await api.delete(`/cart/${removeId}`);
      setCart(data.cart);
      toast.success('Item removed');
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setRemoveId(null);
    }
  };

  if (loading) return <Loader />;

  if (!cart || cart.items.length === 0) {
    return (
      <EmptyState message="Your cart is empty.">
        <Link to="/products" className="mt-5 inline-block rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-7 py-3 font-bold text-white shadow-lg">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  const shipping = cart.subtotal > 999 ? 0 : 49;

  return (
    <div className="fade-up">
      <h1 className="mb-6 text-3xl font-black">Your cart <span className="text-lg font-semibold text-gray-400">({cart.items.length} items)</span></h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.items.map((item) => (
            <div key={item._id} className="flex flex-wrap items-center gap-4 rounded-3xl bg-white p-4 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
              <img src={item.product.images?.[0]} alt={item.product.name} className="h-24 w-24 rounded-2xl object-cover" />
              <div className="min-w-[140px] flex-1">
                <Link to={`/products/${item.product._id}`} className="font-bold hover:text-indigo-600">
                  {item.product.name}
                </Link>
                {item.variant?.size && <p className="text-xs text-gray-500">{item.variant.size} / {item.variant.color}</p>}
                <p className="mt-1 text-sm text-gray-500">₹{item.product.price} each</p>
              </div>
              <div className="flex items-center rounded-full border border-gray-200">
                <button onClick={() => changeQty(item, item.quantity - 1)} disabled={item.quantity <= 1}
                  className="h-9 w-9 text-lg hover:text-indigo-600 disabled:opacity-30">−</button>
                <span className="w-7 text-center font-bold">{item.quantity}</span>
                <button onClick={() => changeQty(item, item.quantity + 1)}
                  className="h-9 w-9 text-lg hover:text-indigo-600">+</button>
              </div>
              <p className="w-24 text-right text-lg font-extrabold">₹{item.product.price * item.quantity}</p>
              <button onClick={() => setRemoveId(item._id)} className="rounded-full p-2 text-red-500 hover:bg-red-50" aria-label="Remove">
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl bg-white p-6 shadow-sm ring-1 ring-gray-100 lg:sticky lg:top-24">
          <h2 className="text-xl font-bold">Order summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between"><span className="text-gray-500">Subtotal</span><span>₹{cart.subtotal}</span></div>
            <div className="flex justify-between"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
          </div>
          {shipping > 0 && (
            <p className="mt-3 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
              Add ₹{999 - cart.subtotal + 1} more for free delivery.
            </p>
          )}
          <Link to="/checkout"
            className="mt-5 block rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 py-3.5 text-center font-bold text-white shadow-lg transition hover:opacity-90">
            Proceed to checkout →
          </Link>
          <p className="mt-3 text-center text-xs text-gray-400">Tax is added at checkout.</p>
        </div>
      </div>

      <ConfirmModal
        open={Boolean(removeId)}
        title="Remove item?"
        message="This item will be removed from your cart."
        onConfirm={confirmRemove}
        onCancel={() => setRemoveId(null)}
      />
    </div>
  );
}