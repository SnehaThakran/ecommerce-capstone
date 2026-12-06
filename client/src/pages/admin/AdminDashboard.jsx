import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/stats')
      .then((r) => setStats(r.data))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Loader />;
  if (!stats) return null;

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Dashboard</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg bg-white p-4 shadow">
          <p className="text-sm text-gray-500">Total orders</p>
          <p className="text-3xl font-bold">{stats.totalOrders}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow">
          <p className="text-sm text-gray-500">Revenue (paid)</p>
          <p className="text-3xl font-bold text-indigo-600">₹{stats.revenue}</p>
        </div>
        <div className="rounded-lg bg-white p-4 shadow">
          <p className="text-sm text-gray-500">Low stock items</p>
          <p className="text-3xl font-bold text-red-600">{stats.lowStock.length}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 font-semibold">Orders by status</h2>
          {stats.ordersByStatus.length === 0 && <p className="text-sm text-gray-500">No orders yet.</p>}
          {stats.ordersByStatus.map((s) => (
            <div key={s._id} className="flex justify-between border-b py-1 text-sm">
              <span>{s._id}</span>
              <b>{s.count}</b>
            </div>
          ))}
        </div>
        <div className="rounded-lg bg-white p-4 shadow">
          <h2 className="mb-2 font-semibold">Low stock (5 or fewer)</h2>
          {stats.lowStock.length === 0 && <p className="text-sm text-gray-500">All products have enough stock.</p>}
          {stats.lowStock.map((p) => (
            <div key={p._id} className="flex justify-between border-b py-1 text-sm">
              <span>{p.name}</span>
              <b>{p.stock}</b>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}