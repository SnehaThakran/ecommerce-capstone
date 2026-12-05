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

  const field = 'rounded border bg-white px-3 py-2 text-sm';

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Products</h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          update({ keyword: keyword.trim() });
        }}
        className="mb-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-6"
      >
        <input
          className={`${field} lg:col-span-2`}
          placeholder="Search products..."
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />
        <select className={field} value={category} onChange={(e) => update({ category: e.target.value })}>
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c._id} value={c._id}>{c.name}</option>
          ))}
        </select>
        <select className={field} value={sort} onChange={(e) => update({ sort: e.target.value })}>
          <option value="">Newest</option>
          <option value="price_asc">Price: low to high</option>
          <option value="price_desc">Price: high to low</option>
          <option value="name_asc">Name A-Z</option>
        </select>
        <input
          className={field}
          type="number"
          min="0"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => update({ minPrice: e.target.value })}
        />
        <input
          className={field}
          type="number"
          min="0"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => update({ maxPrice: e.target.value })}
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={inStock === 'true'}
            onChange={(e) => update({ inStock: e.target.checked ? 'true' : '' })}
          />
          In stock only
        </label>
        <button className="rounded bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700">
          Search
        </button>
        <button type="button" onClick={clear} className="rounded border bg-white px-4 py-2 text-sm">
          Clear filters
        </button>
      </form>

      {loading ? (
        <Loader />
      ) : products.length === 0 ? (
        <EmptyState message="No products match your search." />
      ) : (
        <>
          <p className="mb-3 text-sm text-gray-500">{meta.total} products found</p>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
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