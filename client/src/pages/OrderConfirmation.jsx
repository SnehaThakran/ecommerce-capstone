import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import api from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function OrderConfirmation() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((r) => setOrder(r.data.order))
      .catch(() => setOrder(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!order) return <EmptyState message="Order not found." />;

  return (
    <div className="mx-auto max-w-lg rounded-lg bg-white p-6 text-center shadow">
      <p className="text-5xl">✅</p>
      <h1 className="mt-2 text-2xl font-bold">Thank you for your order!</h1>
      <p className="mt-2 text-sm text-gray-600">Order ID: {order._id}</p>
      <p className="text-sm">Payment: <b>{order.paymentStatus}</b> | Status: <b>{order.orderStatus}</b></p>
      <p className="mt-2 text-xl font-bold text-indigo-600">₹{order.totals.total}</p>
      <div className="mt-5 flex justify-center gap-3">
        <Link to={`/orders/${order._id}`} className="rounded bg-indigo-600 px-4 py-2 text-white">Track order</Link>
        <Link to="/products" className="rounded border px-4 py-2">Continue shopping</Link>
      </div>
    </div>
  );
}