import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/');
  };

  const link = ({ isActive }) =>
    `block whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition ${
      isActive ? 'bg-indigo-600 text-white shadow' : 'text-gray-600 hover:bg-indigo-50 hover:text-indigo-700'
    }`;
  const close = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-gray-100 bg-white/80 backdrop-blur-lg">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-gray-900">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-fuchsia-600 text-white shadow-md">
            S
          </span>
          Shop<span className="text-indigo-600">Easy</span>
        </Link>

        <button className="rounded-lg p-2 text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>

        <div
          className={`${open ? 'block' : 'hidden'} absolute left-0 top-full w-full space-y-1 border-b bg-white p-3 shadow-xl md:static md:flex md:w-auto md:items-center md:gap-1 md:space-y-0 md:border-0 md:bg-transparent md:p-0 md:shadow-none`}
        >
          <NavLink to="/products" className={link} onClick={close}>Products</NavLink>
          {user?.role === 'customer' && (
            <>
              <NavLink to="/cart" className={link} onClick={close}>🛒 Cart</NavLink>
              <NavLink to="/wishlist" className={link} onClick={close}>♡ Wishlist</NavLink>
              <NavLink to="/orders" className={link} onClick={close}>My Orders</NavLink>
            </>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={link} onClick={close}>Admin</NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/profile" className={link} onClick={close}>
                <span className="mr-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
                  {user.name[0].toUpperCase()}
                </span>
                {user.name.split(' ')[0]}
              </NavLink>
              <button
                onClick={handleLogout}
                className="w-full rounded-full border border-gray-200 px-4 py-2 text-left text-sm font-semibold text-gray-700 hover:bg-gray-50 md:ml-1 md:w-auto"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className={link} onClick={close}>Login</NavLink>
              <Link
                to="/register"
                onClick={close}
                className="block rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-5 py-2 text-center text-sm font-bold text-white shadow-md hover:opacity-90 md:ml-1"
              >
                Sign up
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}