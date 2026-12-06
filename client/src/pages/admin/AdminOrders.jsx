import { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api, { errMsg } from '../../services/api';
import Loader from '../../components/Loader';
import EmptyState from '../../components/EmptyState';

const STATUSES = ['Placed', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);

  const load = useCallback(() => {
    api
      .get('/admin/orders', { params: { status: filter } })
      .then((r) => setOrders(r.data.orders))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, [filter]);

  useEffect(() => {
    load();
  }, [load]);

  const changeStatus = async (id, status) => {
    try {
      await api.put(`/admin/orders/${id}/status`, { status });
      toast.success(`Order marked ${status}`);
      load();
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  if (loading) return <Loader />;

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Orders</h1>
        <select className="rounded border bg-white px-3 py-2 text-sm" value={filter}
          onChange={(e) => setFilter(e.target.value)}>
          <option value="">All statuses</option>
          {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
        </select>
      </div>

      {orders.length === 0 ? (
        <EmptyState message="No orders found." />
      ) : (
        <div className="overflow-x-auto rounded-lg bg-white shadow">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Total</th>
                <th className="p-3">Payment</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id} className="border-b">
                  <td className="p-3">#{o._id.slice(-8)}<br /><span className="text-xs text-gray-500">{new Date(o.createdAt).toLocaleDateString()}</span></td>
                  <td className="p-3">{o.user?.name}<br /><span className="text-xs text-gray-500">{o.user?.email}</span></td>
                  <td className="p-3">₹{o.totals.total}</td>
                  <td className="p-3">{o.paymentStatus}</td>
                  <td className="p-3">
                    <select className="rounded border bg-white px-2 py-1" value={o.orderStatus}
                      disabled={o.orderStatus === 'Cancelled'}
                      onChange={(e) => changeStatus(o._id, e.target.value)}>
                      {STATUSES.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}