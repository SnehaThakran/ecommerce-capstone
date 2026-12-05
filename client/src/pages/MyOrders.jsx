import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/orders/my')
      .then((r) => setOrders(r.data.orders))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;

  if (orders.length === 0) {
    return (
      <EmptyState message="You have no orders yet.">
        <Link to="/products" className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-white">
          Start shopping
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">My orders</h1>
      <div className="space-y-3">
        {orders.map((o) => (
          <Link key={o._id} to={`/orders/${o._id}`} className="block rounded-lg bg-white p-4 shadow hover:shadow-md">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm text-gray-500">#{o._id.slice(-8)} - {new Date(o.createdAt).toLocaleDateString()}</span>
              <span className="rounded bg-indigo-100 px-2 py-1 text-xs font-semibold text-indigo-700">{o.orderStatus}</span>
            </div>
            <p className="mt-1 text-sm">{o.itemsSnapshot.length} item(s) - Payment: {o.paymentStatus}</p>
            <p className="font-bold">₹{o.totals.total}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}