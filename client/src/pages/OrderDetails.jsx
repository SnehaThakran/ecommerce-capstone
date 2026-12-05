import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ConfirmModal from '../components/ConfirmModal';

const STEPS = ['Placed', 'Confirmed', 'Shipped', 'Delivered'];

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [confirm, setConfirm] = useState(false);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((r) => setOrder(r.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  const cancel = async () => {
    try {
      const { data } = await api.put(`/orders/${id}/cancel`);
      setOrder(data.order);
      toast.success('Order cancelled');
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setConfirm(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return <EmptyState message="Order not found." />;

  const cancelled = order.orderStatus === 'Cancelled';
  const stepIndex = STEPS.indexOf(order.orderStatus);
  const canCancel = ['Placed', 'Confirmed'].includes(order.orderStatus);
  const a = order.addressSnapshot;

  return (
    <div>
      <Link to="/orders" className="text-sm text-indigo-600">Back to orders</Link>
      <h1 className="mb-1 mt-2 text-2xl font-bold">Order #{order._id.slice(-8)}</h1>
      <p className="text-sm text-gray-500">Placed on {new Date(order.createdAt).toLocaleString()}</p>

      <div className="my-5 rounded-lg bg-white p-4 shadow">
        {cancelled ? (
          <p className="font-semibold text-red-600">This order was cancelled.</p>
        ) : (
          <div className="flex justify-between">
            {STEPS.map((s, i) => (
              <div key={s} className={`flex-1 text-center text-sm ${i <= stepIndex ? 'font-bold text-indigo-600' : 'text-gray-400'}`}>
                <div className={`mx-auto mb-1 h-3 w-3 rounded-full ${i <= stepIndex ? 'bg-indigo-600' : 'bg-gray-300'}`} />
                {s}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="space-y-3 md:col-span-2">
          {order.itemsSnapshot.map((i) => (
            <div key={i.product + (i.variant?.size || '')} className="flex items-center gap-3 rounded-lg bg-white p-3 shadow">
              <img src={i.image} alt={i.name} className="h-16 w-16 rounded object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{i.name}</p>
                {i.variant?.size && <p className="text-xs text-gray-500">{i.variant.size} / {i.variant.color}</p>}
                <p className="text-sm text-gray-600">₹{i.price} x {i.quantity}</p>
              </div>
              <p className="font-semibold">₹{i.price * i.quantity}</p>
            </div>
          ))}
        </div>

        <div className="space-y-4">
          <div className="rounded-lg bg-white p-4 text-sm shadow">
            <h2 className="mb-1 font-semibold">Delivery address</h2>
            <p>{a.fullName} ({a.phone})</p>
            <p>{a.street}, {a.city}, {a.state} - {a.pincode}</p>
          </div>
          <div className="rounded-lg bg-white p-4 text-sm shadow">
            <h2 className="mb-1 font-semibold">Payment</h2>
            <p>Status: <b>{order.paymentStatus}</b></p>
            <div className="mt-2 flex justify-between"><span>Subtotal</span><span>₹{order.totals.subtotal}</span></div>
            <div className="flex justify-between"><span>Shipping</span><span>₹{order.totals.shipping}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>₹{order.totals.tax}</span></div>
            <div className="flex justify-between font-bold"><span>Total</span><span>₹{order.totals.total}</span></div>
            {order.paymentStatus !== 'Paid' && !cancelled && (
              <Link to={`/payment/${order._id}`} className="mt-3 block rounded bg-indigo-600 py-2 text-center text-white">
                Pay now
              </Link>
            )}
          </div>
          {canCancel && (
            <button onClick={() => setConfirm(true)} className="w-full rounded border border-red-300 py-2 text-red-600">
              Cancel order
            </button>
          )}
        </div>
      </div>

      <ConfirmModal
        open={confirm}
        title="Cancel this order?"
        message="Stock will be restored and the order will be marked as cancelled."
        onConfirm={cancel}
        onCancel={() => setConfirm(false)}
      />
    </div>
  );
}
