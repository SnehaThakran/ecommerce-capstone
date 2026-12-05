import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function Payment() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((r) => setOrder(r.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  const pay = async (outcome) => {
    setBusy(true);
    try {
      const { data } = await api.post('/payments/mock', { orderId: id, outcome });
      if (outcome === 'success') {
        toast.success(data.message);
        navigate(`/order-confirmation/${id}`);
      } else {
        toast.error(data.message);
        setOrder(data.order);
      }
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  if (loading) return <Loader />;
  if (!order) return <EmptyState message="Order not found." />;

  return (
    <div className="mx-auto max-w-md rounded-lg bg-white p-6 text-center shadow">
      <p className="mb-3 inline-block rounded bg-yellow-100 px-3 py-1 text-xs font-bold text-yellow-800">
        MOCK PAYMENT - TEST MODE
      </p>
      <h1 className="text-2xl font-bold">Pay for your order</h1>
      <p className="mt-2 text-gray-600">Order total</p>
      <p className="text-3xl font-bold text-indigo-600">₹{order.totals.total}</p>
      <p className="mt-2 text-sm">
        Payment status: <b>{order.paymentStatus}</b>
      </p>
      <p className="mt-2 text-xs text-gray-500">No card details are collected. This is a simulation.</p>

      {order.paymentStatus === 'Paid' ? (
        <button onClick={() => navigate(`/order-confirmation/${id}`)}
          className="mt-5 w-full rounded bg-indigo-600 py-2 text-white">View order</button>
      ) : (
        <div className="mt-5 space-y-2">
          <button onClick={() => pay('success')} disabled={busy}
            className="w-full rounded bg-green-600 py-2 text-white hover:bg-green-700 disabled:opacity-60">
            Pay now (Success)
          </button>
          <button onClick={() => pay('failure')} disabled={busy}
            className="w-full rounded border py-2 text-red-600 disabled:opacity-60">
            Simulate failure
          </button>
        </div>
      )}
    </div>
  );
}