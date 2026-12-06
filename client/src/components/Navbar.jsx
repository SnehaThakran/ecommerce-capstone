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
    `block whitespace-nowrap px-3 py-2 text-sm font-medium transition ${
      isActive ? 'text-forest underline decoration-clay decoration-2 underline-offset-8' : 'text-ink/70 hover:text-ink'
    }`;
  const close = () => setOpen(false);

  return (
    <nav className="sticky top-0 z-40 border-b border-sand bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link to="/" className="font-display text-2xl font-semibold tracking-tight text-forest">
          Shop<span className="italic text-clay">Easy</span>
        </Link>

        <button className="p-2 text-2xl md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? '✕' : '☰'}
        </button>

        <div
          className={`${open ? 'block' : 'hidden'} absolute left-0 top-full w-full border-b border-sand bg-cream p-4 md:static md:flex md:w-auto md:items-center md:gap-2 md:border-0 md:bg-transparent md:p-0`}
        >
          <NavLink to="/products" className={link} onClick={close}>Shop</NavLink>
          {user?.role === 'customer' && (
            <>
              <NavLink to="/cart" className={link} onClick={close}>Cart</NavLink>
              <NavLink to="/wishlist" className={link} onClick={close}>Wishlist</NavLink>
              <NavLink to="/orders" className={link} onClick={close}>Orders</NavLink>
            </>
          )}
          {user?.role === 'admin' && (
            <NavLink to="/admin" className={link} onClick={close}>Admin</NavLink>
          )}
          {user ? (
            <>
              <NavLink to="/profile" className={link} onClick={close}>{user.name.split(' ')[0]}</NavLink>
              <button
                onClick={handleLogout}
                className="mt-2 w-full rounded-full border border-ink/20 px-5 py-2 text-left text-sm font-medium hover:bg-ink hover:text-cream md:ml-2 md:mt-0 md:w-auto"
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
                className="mt-2 block rounded-full bg-ink px-6 py-2.5 text-center text-sm font-medium text-cream transition hover:bg-forest md:ml-2 md:mt-0"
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