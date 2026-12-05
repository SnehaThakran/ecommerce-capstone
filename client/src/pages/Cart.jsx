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
        <Link to="/products" className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-white">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Your cart</h1>
      <div className="space-y-3">
        {cart.items.map((item) => (
          <div key={item._id} className="flex items-center gap-4 rounded-lg bg-white p-3 shadow">
            <img src={item.product.images?.[0]} alt={item.product.name} className="h-20 w-20 rounded object-cover" />
            <div className="flex-1">
              <Link to={`/products/${item.product._id}`} className="font-semibold hover:text-indigo-600">
                {item.product.name}
              </Link>
              {item.variant?.size && (
                <p className="text-xs text-gray-500">{item.variant.size} / {item.variant.color}</p>
              )}
              <p className="text-sm text-gray-600">₹{item.product.price}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => changeQty(item, item.quantity - 1)} disabled={item.quantity <= 1}
                className="h-8 w-8 rounded border disabled:opacity-40">-</button>
              <span className="w-6 text-center">{item.quantity}</span>
              <button onClick={() => changeQty(item, item.quantity + 1)}
                className="h-8 w-8 rounded border">+</button>
            </div>
            <p className="w-24 text-right font-semibold">₹{item.product.price * item.quantity}</p>
            <button onClick={() => setRemoveId(item._id)} className="text-sm text-red-600">Remove</button>
          </div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between rounded-lg bg-white p-4 shadow">
        <p className="text-lg">Subtotal: <span className="font-bold">₹{cart.subtotal}</span></p>
        <Link to="/checkout" className="rounded bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700">
          Proceed to checkout
        </Link>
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