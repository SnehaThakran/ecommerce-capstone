import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

export default function ProductDetails() {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [img, setImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [variantIdx, setVariantIdx] = useState(0);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((r) => setProduct(r.data.product))
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <Loader />;
  if (!product) {
    return (
      <EmptyState message="Product not found.">
        <Link to="/products" className="text-indigo-600">Back to products</Link>
      </EmptyState>
    );
  }

  const out = product.stock < 1;
  const isCustomer = user?.role === 'customer';

  const needLogin = () => {
    toast.error('Please login first');
    navigate('/login', { state: { from: { pathname: `/products/${id}` } } });
  };

  const addToCart = async () => {
    if (!user) return needLogin();
    setBusy(true);
    try {
      const variant = product.variants?.[variantIdx];
      await api.post('/cart', {
        productId: product._id,
        quantity: qty,
        variant: variant ? { size: variant.size, color: variant.color } : undefined,
      });
      toast.success('Added to cart');
    } catch (e) {
      toast.error(errMsg(e));
    } finally {
      setBusy(false);
    }
  };

  const addToWishlist = async () => {
    if (!user) return needLogin();
    try {
      await api.post(`/wishlist/${product._id}`);
      toast.success('Added to wishlist');
    } catch (e) {
      toast.error(errMsg(e));
    }
  };

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <div>
        <img src={product.images?.[img]} alt={product.name} className="w-full rounded-lg object-cover" />
        {product.images?.length > 1 && (
          <div className="mt-2 flex gap-2">
            {product.images.map((src, i) => (
              <img
                key={src}
                src={src}
                alt=""
                onClick={() => setImg(i)}
                className={`h-16 w-16 cursor-pointer rounded object-cover ${i === img ? 'ring-2 ring-indigo-600' : ''}`}
              />
            ))}
          </div>
        )}
      </div>

      <div>
        <p className="text-sm text-gray-500">{product.category?.name}</p>
        <h1 className="text-3xl font-bold">{product.name}</h1>
        <p className="mt-2 text-2xl font-bold text-indigo-600">₹{product.price}</p>
        <p className={`mt-1 text-sm ${out ? 'text-red-600' : 'text-green-600'}`}>
          {out ? 'Out of stock' : `In stock (${product.stock} available)`}
        </p>
        <p className="mt-4 text-gray-700">{product.description}</p>

        {product.variants?.length > 0 && (
          <label className="mt-4 block text-sm">
            Variant
            <select
              className="mt-1 block rounded border bg-white px-3 py-2"
              value={variantIdx}
              onChange={(e) => setVariantIdx(Number(e.target.value))}
            >
              {product.variants.map((v, i) => (
                <option key={i} value={i}>{v.size} / {v.color}</option>
              ))}
            </select>
          </label>
        )}

        {(!user || isCustomer) && (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <input
              type="number"
              min="1"
              max={product.stock}
              value={qty}
              disabled={out}
              onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
              className="w-20 rounded border bg-white px-3 py-2"
            />
            <button
              onClick={addToCart}
              disabled={out || busy}
              className="rounded bg-indigo-600 px-6 py-2 text-white hover:bg-indigo-700 disabled:opacity-50"
            >
              Add to cart
            </button>
            <button onClick={addToWishlist} className="rounded border bg-white px-6 py-2 hover:bg-gray-50">
              Add to wishlist
            </button>
          </div>
        )}
      </div>
    </div>
  );
}