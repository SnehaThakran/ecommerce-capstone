import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import ProductCard from '../components/ProductCard';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';

export default function Products() {
  const [params, setParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1, total: 0 });
  const [loading, setLoading] = useState(true);
  const [keyword, setKeyword] = useState(params.get('keyword') || '');

  const category = params.get('category') || '';
  const minPrice = params.get('minPrice') || '';
  const maxPrice = params.get('maxPrice') || '';
  const sort = params.get('sort') || '';
  const inStock = params.get('inStock') || '';
  const search = params.get('keyword') || '';
  const page = Number(params.get('page')) || 1;

  const update = (changes) => {
    const next = new URLSearchParams(params);
    Object.entries({ page: 1, ...changes }).forEach(([k, v]) => {
      if (v) next.set(k, v);
      else next.delete(k);
    });
    setParams(next);
  };

  useEffect(() => {
    api.get('/categories').then((r) => setCategories(r.data.categories)).catch(() => {});
  }, []);

  useEffect(() => {
    api
      .get('/products', {
        params: { keyword: search, category, minPrice, maxPrice, sort, inStock, page, limit: 8 },
      })
      .then((r) => {
        setProducts(r.data.products);
        setMeta({ page: r.data.page, pages: r.data.pages, total: r.data.total });
      })
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, [search, category, minPrice, maxPrice, sort, inStock, page]);

  const clear = () => {
    setKeyword('');
    setParams({});
  };

  const field =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100';

  return (
    <div>
      <div className="mb-6 rounded-3xl bg-gradient-to-r from-indigo-600 to-fuchsia-600 px-8 py-8 text-white shadow-lg">
        <h1 className="text-3xl font-black">All products</h1>
        <p className="mt-1 text-indigo-100">Find exactly what you are looking for.</p>
      </div>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          update({ keyword: keyword.trim() });
        }}
        className="mb-8 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-gray-100"
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input className={`${field} lg:col-span-2`} placeholder="🔍  Search products..." value={keyword}
            onChange={(e) => setKeyword(e.target.value)} />
          <select className={field} value={category} onChange={(e) => update({ category: e.target.value })}>
            <option value="">All categories</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </select>
          <select className={field} value={sort} onChange={(e) => update({ sort: e.target.value })}>
            <option value="">Newest</option>
            <option value="price_asc">Price: low to high</option>
            <option value="price_desc">Price: high to low</option>
            <option value="name_asc">Name A-Z</option>
          </select>
          <input className={field} type="number" min="0" placeholder="Min price (₹)" value={minPrice}
            onChange={(e) => update({ minPrice: e.target.value })} />
          <input className={field} type="number" min="0" placeholder="Max price (₹)" value={maxPrice}
            onChange={(e) => update({ maxPrice: e.target.value })} />
          <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 px-4 py-2.5 text-sm">
            <input type="checkbox" checked={inStock === 'true'}
              onChange={(e) => update({ inStock: e.target.checked ? 'true' : '' })} />
            In stock only
          </label>
          <div className="flex gap-2">
            <button className="flex-1 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-indigo-700">
              Search
            </button>
            <button type="button" onClick={clear}
              className="flex-1 rounded-xl border border-gray-200 px-4 py-2.5 text-sm font-semibold hover:bg-gray-50">
              Clear
            </button>
          </div>
        </div>
      </form>

      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <EmptyState message="No products match your search.">
          <button onClick={clear} className="mt-4 rounded-full bg-indigo-600 px-6 py-2 text-sm font-semibold text-white">
            Clear filters
          </button>
        </EmptyState>
      ) : (
        <>
          <p className="mb-4 text-sm text-gray-500">
            Showing <b className="text-gray-900">{products.length}</b> of {meta.total} products
          </p>
          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
            {products.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
          <Pagination page={meta.page} pages={meta.pages} onChange={(p) => update({ page: p })} />
        </>
      )}
    </div>
  );
}