import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-20 bg-gray-950 text-gray-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="flex items-center gap-2 text-xl font-black text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500">S</span>
            ShopEasy
          </p>
          <p className="mt-3 max-w-sm text-sm leading-relaxed">
            A full-stack e-commerce capstone project built with React, Node.js, Express and MongoDB.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white">Shop</p>
          <Link to="/products" className="block py-1 hover:text-white">All products</Link>
          <Link to="/cart" className="block py-1 hover:text-white">Cart</Link>
          <Link to="/wishlist" className="block py-1 hover:text-white">Wishlist</Link>
          <Link to="/orders" className="block py-1 hover:text-white">My orders</Link>
        </div>
        <div className="text-sm">
          <p className="mb-3 font-bold text-white">Good to know</p>
          <p className="py-1">🚚 Free delivery above ₹999</p>
          <p className="py-1">🔒 Test-mode payments only</p>
          <p className="py-1">↩️ Cancel before shipping</p>
        </div>
      </div>
      <p className="border-t border-gray-800 py-5 text-center text-xs text-gray-500">
        Product photos from Unsplash / Pexels. Payments are simulated.
      </p>
    </footer>
  );
}