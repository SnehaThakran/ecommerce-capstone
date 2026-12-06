import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-24 bg-forest text-cream/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl font-semibold text-cream">
            Shop<span className="italic text-clay">Easy</span>
          </p>
          <p className="mt-4 max-w-sm text-sm leading-relaxed">
            Thoughtfully chosen everyday essentials. A full-stack capstone project built with React, Node.js, Express and MongoDB.
          </p>
        </div>
        <div className="text-sm">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cream">Shop</p>
          <Link to="/products" className="block py-1 hover:text-cream">All products</Link>
          <Link to="/cart" className="block py-1 hover:text-cream">Cart</Link>
          <Link to="/wishlist" className="block py-1 hover:text-cream">Wishlist</Link>
          <Link to="/orders" className="block py-1 hover:text-cream">Orders</Link>
        </div>
        <div className="text-sm">
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-cream">Good to know</p>
          <p className="py-1">Free delivery above ₹999</p>
          <p className="py-1">Test-mode payments only</p>
          <p className="py-1">Cancel before shipping</p>
        </div>
      </div>
      <p className="border-t border-cream/10 py-5 text-center text-xs text-cream/50">
        Product photos from Unsplash / Pexels. Payments are simulated.
      </p>
    </footer>
  );
}