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
    Promise.all([api.get('/categories'), api.get('/products', { params: { limit: 4, sort: 'newest' } })])
      .then(([c, p]) => {
        setCategories(c.data.categories);
        setProducts(p.data.products);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      <section className="rounded-lg bg-indigo-600 px-6 py-14 text-center text-white">
        <h1 className="text-4xl font-bold">Welcome to ShopEasy</h1>
        <p className="mt-2">Electronics, clothing, books and more.</p>
        <Link to="/products" className="mt-6 inline-block rounded bg-white px-6 py-2 font-semibold text-indigo-600">
          Shop now
        </Link>
      </section>

      <h2 className="mb-3 mt-10 text-xl font-bold">Shop by category</h2>
      <div className="flex flex-wrap gap-3">
        {categories.map((c) => (
          <Link key={c._id} to={`/products?category=${c._id}`}
            className="rounded-full border bg-white px-4 py-2 text-sm hover:border-indigo-600 hover:text-indigo-600">
            {c.name}
          </Link>
        ))}
      </div>

      <h2 className="mb-3 mt-10 text-xl font-bold">New arrivals</h2>
      {loading ? <Loader /> : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      )}
    </div>
  );
}