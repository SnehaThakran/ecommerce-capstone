import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

const ICONS = {
  Electronics: '🎧',
  Clothing: '👕',
  Books: '📚',
  'Home & Kitchen': '🍳',
  Sports: '⚽',
};

const TINTS = [
  'from-indigo-50 to-indigo-100',
  'from-pink-50 to-pink-100',
  'from-amber-50 to-amber-100',
  'from-emerald-50 to-emerald-100',
  'from-orange-50 to-orange-100',
];

export default function Home() {
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([api.get('/categories'), api.get('/products', { params: { limit: 8, sort: 'newest' } })])
      .then(([c, p]) => {
        setCategories(c.data.categories);
        setProducts(p.data.products);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const heroPics = products.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-700 via-violet-600 to-fuchsia-600 px-6 py-14 text-white shadow-xl md:px-14 md:py-20">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10 blur-sm" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-400/20 blur-sm" />
        <div className="relative grid items-center gap-10 md:grid-cols-2">
          <div className="fade-up">
            <span className="inline-block rounded-full bg-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest backdrop-blur">
              ✨ New season deals
            </span>
            <h1 className="mt-5 text-4xl font-black leading-[1.1] md:text-6xl">
              Shop smarter.
              <br />
              <span className="bg-gradient-to-r from-amber-200 to-pink-200 bg-clip-text text-transparent">
                Live better.
              </span>
            </h1>
            <p className="mt-5 max-w-md text-lg text-indigo-100">
              Electronics, fashion, books and home essentials, delivered fast with free shipping over ₹999.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/products" className="rounded-full bg-white px-8 py-3.5 font-bold text-indigo-700 shadow-xl transition hover:-translate-y-0.5 hover:bg-indigo-50">
                Shop now →
              </Link>
              <Link to="/register" className="rounded-full border-2 border-white/50 px-8 py-3.5 font-bold transition hover:bg-white/10">
                Create account
              </Link>
            </div>
          </div>

          <div className="relative hidden h-80 md:block">
            {heroPics.map((p, i) => (
              <img
                key={p._id}
                src={p.images?.[0]}
                alt={p.name}
                className="absolute h-56 w-56 rounded-3xl border-4 border-white/80 object-cover shadow-2xl"
                style={{
                  top: `${[0, 70, 20][i]}px`,
                  left: `${[0, 150, 290][i]}px`,
                  transform: `rotate(${[-6, 5, -3][i]}deg)`,
                }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Perks */}
      <section className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['🚚', 'Free delivery', 'On orders above ₹999'],
          ['🔒', 'Secure checkout', 'Safe test-mode payments'],
          ['↩️', 'Easy cancellation', 'Cancel before it ships'],
        ].map(([icon, title, text]) => (
          <div key={title} className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-100 transition hover:shadow-md">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-2xl">{icon}</span>
            <div>
              <p className="font-bold">{title}</p>
              <p className="text-sm text-gray-500">{text}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Categories */}
      <h2 className="mb-5 mt-14 text-3xl font-extrabold">Shop by category</h2>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {categories.map((c, i) => (
          <Link
            key={c._id}
            to={`/products?category=${c._id}`}
            className={`group rounded-3xl bg-gradient-to-br ${TINTS[i % TINTS.length]} p-6 text-center ring-1 ring-black/5 transition hover:-translate-y-1.5 hover:shadow-xl`}
          >
            <span className="inline-block text-5xl transition group-hover:scale-125">{ICONS[c.name] || '🛍️'}</span>
            <p className="mt-3 font-bold text-gray-800">{c.name}</p>
          </Link>
        ))}
      </div>

      {/* New arrivals */}
      <div className="mb-5 mt-14 flex items-end justify-between">
        <div>
          <h2 className="text-3xl font-extrabold">New arrivals</h2>
          <p className="text-sm text-gray-500">Fresh picks, just added.</p>
        </div>
        <Link to="/products" className="text-sm font-bold text-indigo-600 hover:underline">View all →</Link>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}

      {/* Promo banner */}
      <section className="mt-14 overflow-hidden rounded-[2rem] bg-gray-900 px-8 py-12 text-center text-white md:px-16">
        <h2 className="text-3xl font-black md:text-4xl">Free shipping on orders above ₹999</h2>
        <p className="mx-auto mt-3 max-w-xl text-gray-400">
          Add your favourites to the cart and check out in minutes.
        </p>
        <Link to="/products" className="mt-6 inline-block rounded-full bg-gradient-to-r from-indigo-500 to-fuchsia-500 px-8 py-3 font-bold shadow-lg hover:opacity-90">
          Start shopping
        </Link>
      </section>
    </div>
  );
}