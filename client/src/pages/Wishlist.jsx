import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';
import ProductCard from '../components/ProductCard';

export default function Wishlist() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/wishlist')
      .then((r) => setProducts(r.data.products))
      .catch((e) => toast.error(errMsg(e)))
      .finally(() => setLoading(false));
  }, []);

  const remove = async (id) => {
    try {
      const { data } = await api.delete(`/wishlist/${id}`);
      setProducts(data.products);
      toast.success('Removed from wishlist');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  if (loading) return <Loader />;

  if (products.length === 0) {
    return (
      <EmptyState message="Your wishlist is empty.">
        <Link to="/products" className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-white">
          Browse products
        </Link>
      </EmptyState>
    );
  }

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Your wishlist</h1>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {products.map((p) => (
          <div key={p._id}>
            <ProductCard product={p} />
            <button onClick={() => remove(p._id)} className="mt-2 w-full rounded border bg-white py-1 text-sm text-red-600">
              Remove
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}