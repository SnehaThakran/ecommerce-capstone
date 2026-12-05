import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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

  const link = 'block whitespace-nowrap px-3 py-2 text-sm text-gray-700 hover:text-indigo-600';

  return (
    <nav className="relative border-b bg-white">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-xl font-bold text-indigo-600">ShopEasy</Link>

        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          <span className="text-2xl">☰</span>
        </button>

        <div
          className={`${open ? 'block' : 'hidden'} absolute left-0 top-full z-10 w-full border-b bg-white md:static md:flex md:w-auto md:items-center md:border-0`}
        >
          <Link to="/products" className={link} onClick={() => setOpen(false)}>Products</Link>
          {user && user.role === 'customer' && (
            <>
              <Link to="/cart" className={link} onClick={() => setOpen(false)}>Cart</Link>
              <Link to="/wishlist" className={link} onClick={() => setOpen(false)}>Wishlist</Link>
              <Link to="/orders" className={link} onClick={() => setOpen(false)}>My Orders</Link>
            </>
          )}
          {user && user.role === 'admin' && (
            <Link to="/admin" className={link} onClick={() => setOpen(false)}>Admin</Link>
          )}
          {user ? (
            <>
              <Link to="/profile" className={link} onClick={() => setOpen(false)}>
                Hi, {user.name.split(' ')[0]}
              </Link>
              <button onClick={handleLogout} className={`${link} w-full text-left`}>Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" className={link} onClick={() => setOpen(false)}>Login</Link>
              <Link to="/register" className={link} onClick={() => setOpen(false)}>Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}