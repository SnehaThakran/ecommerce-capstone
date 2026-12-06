import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';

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

  const hero = products.slice(0, 2);

  return (
    <div>
      {/* Hero */}
      <section className="grid items-center gap-12 py-6 md:grid-cols-2">
        <div className="fade-up">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">The everyday edit</p>
          <h1 className="mt-5 font-display text-5xl font-semibold leading-[1.05] md:text-7xl">
            Everyday things,
            <br />
            <span className="italic text-forest">beautifully</span> chosen.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink/65">
            Electronics, clothing, books and home essentials, picked for quality and delivered free over ₹999.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-6">
            <Link to="/products" className="rounded-full bg-ink px-8 py-4 text-sm font-semibold text-cream transition hover:-translate-y-0.5 hover:bg-forest">
              Shop the collection
            </Link>
            <Link to="/register" className="text-sm font-semibold underline decoration-clay decoration-2 underline-offset-8">
              Create an account
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {hero.map((p, i) => (
            <Link
              key={p._id}
              to={`/products/${p._id}`}
              className={`overflow-hidden rounded-t-[999px] rounded-b-2xl bg-sand ${i === 1 ? 'mt-14' : ''}`}
            >
              <img src={p.images?.[0]} alt={p.name} className="aspect-[3/4] w-full object-cover transition duration-700 hover:scale-105" />
            </Link>
          ))}
        </div>
      </section>

      {/* Perks strip */}
      <section className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-sand bg-sand text-center text-sm sm:grid-cols-3">
        {['Free delivery above ₹999', 'Cancel before it ships', 'Secure test-mode checkout'].map((t) => (
          <p key={t} className="bg-cream px-4 py-5 font-medium text-ink/70">{t}</p>
        ))}
      </section>

      {/* Categories */}
      <div className="mb-8 mt-24 flex items-end justify-between">
        <h2 className="font-display text-4xl font-semibold">Shop by category</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {categories.map((c, i) => (
          <Link
            key={c._id}
            to={`/products?category=${c._id}`}
            className="group flex min-h-[170px] flex-col justify-between rounded-3xl border border-sand bg-white/50 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-forest hover:bg-forest hover:text-cream"
          >
            <span className="font-display text-sm italic text-clay group-hover:text-cream/70">0{i + 1}</span>
            <div>
              <p className="font-display text-2xl font-semibold leading-tight">{c.name}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-widest opacity-60 transition group-hover:translate-x-1">Explore →</p>
            </div>
          </Link>
        ))}
      </div>

      {/* New arrivals */}
      <div className="mb-8 mt-24 flex items-end justify-between">
        <div>
          <h2 className="font-display text-4xl font-semibold">New arrivals</h2>
          <p className="mt-1 text-sm text-ink/55">Fresh picks, just added.</p>
        </div>
        <Link to="/products" className="text-sm font-semibold underline decoration-clay decoration-2 underline-offset-8">
          View all
        </Link>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className="grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p._id} product={p} />
          ))}
        </div>
      )}

      {/* Promo */}
      <section className="mt-24 rounded-[2rem] bg-forest px-8 py-16 text-center text-cream md:px-20">
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">Free shipping</p>
        <h2 className="mx-auto mt-4 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
          Free delivery on every order above ₹999
        </h2>
        <Link to="/products" className="mt-8 inline-block rounded-full bg-cream px-8 py-4 text-sm font-semibold text-forest transition hover:-translate-y-0.5">
          Start shopping
        </Link>
      </section>
    </div>
  );
}