import { NavLink, Outlet } from 'react-router-dom';

export default function AdminLayout() {
  const link = ({ isActive }) =>
    `block rounded px-3 py-2 text-sm ${isActive ? 'bg-indigo-600 text-white' : 'text-gray-700 hover:bg-gray-100'}`;

  return (
    <div className="grid gap-6 md:grid-cols-5">
      <aside className="h-fit rounded-lg bg-white p-3 shadow md:col-span-1">
        <p className="mb-2 px-3 text-xs font-bold uppercase text-gray-400">Admin</p>
        <NavLink end to="/admin" className={link}>Dashboard</NavLink>
        <NavLink to="/admin/products" className={link}>Products</NavLink>
        <NavLink to="/admin/categories" className={link}>Categories</NavLink>
        <NavLink to="/admin/orders" className={link}>Orders</NavLink>
      </aside>
      <section className="md:col-span-4">
        <Outlet />
      </section>
    </div>
  );
}