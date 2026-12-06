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
        <Link to="/products" className="mt-6 inline-block rounded-full bg-ink px-7 py-3 text-sm font-semibold text-cream hover:bg-forest">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  const shipping = cart.subtotal > 999 ? 0 : 49;

  return (
    <div className="fade-up">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">Your bag</p>
      <h1 className="mb-8 mt-2 font-display text-5xl font-semibold">
        Cart <span className="text-2xl italic text-ink/40">({cart.items.length})</span>
      </h1>

      <div className="grid gap-10 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.items.map((item) => (
            <div key={item._id} className="flex flex-wrap items-center gap-5 rounded-3xl border border-sand bg-white/60 p-4">
              <img src={item.product.images?.[0]} alt={item.product.name} className="h-28 w-24 rounded-2xl object-cover" />
              <div className="min-w-[140px] flex-1">
                <Link to={`/products/${item.product._id}`} className="font-display text-xl font-semibold hover:text-forest">
                  {item.product.name}
                </Link>
                {item.variant?.size && <p className="text-xs text-ink/50">{item.variant.size} / {item.variant.color}</p>}
                <p className="mt-1 text-sm text-ink/55">₹{item.product.price} each</p>
              </div>
              <div className="flex items-center rounded-full border border-ink/20">
                <button onClick={() => changeQty(item, item.quantity - 1)} disabled={item.quantity <= 1}
                  className="h-10 w-10 text-lg hover:text-clay disabled:opacity-30">−</button>
                <span className="w-7 text-center font-semibold">{item.quantity}</span>
                <button onClick={() => changeQty(item, item.quantity + 1)}
                  className="h-10 w-10 text-lg hover:text-clay">+</button>
              </div>
              <p className="w-24 text-right font-display text-xl font-semibold">₹{item.product.price * item.quantity}</p>
              <button onClick={() => setRemoveId(item._id)} className="text-sm text-clay underline underline-offset-4">
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="h-fit rounded-3xl bg-forest p-7 text-cream lg:sticky lg:top-24">
          <h2 className="font-display text-2xl font-semibold">Order summary</h2>
          <div className="mt-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-cream/70">Subtotal</span><span>₹{cart.subtotal}</span></div>
            <div className="flex justify-between"><span className="text-cream/70">Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
          </div>
          {shipping > 0 && (
            <p className="mt-4 rounded-xl bg-cream/10 p-3 text-xs">
              Add ₹{999 - cart.subtotal + 1} more for free delivery.
            </p>
          )}
          <Link to="/checkout"
            className="mt-6 block rounded-full bg-cream py-3.5 text-center text-sm font-semibold text-forest transition hover:-translate-y-0.5">
            Proceed to checkout →
          </Link>
          <p className="mt-3 text-center text-xs text-cream/50">Tax is added at checkout.</p>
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