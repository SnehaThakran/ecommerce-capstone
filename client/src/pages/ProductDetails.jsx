import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import api, { errMsg } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

const PLACEHOLDER =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#e2e8f0"/><text x="300" y="320" font-size="28" font-family="Arial" fill="#64748b" text-anchor="middle">Photo coming soon</text></svg>'
  );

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
        <Link to="/products" className="mt-4 inline-block font-semibold text-indigo-600">Back to products</Link>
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
    <div className="fade-up">
      <p className="mb-5 text-sm text-gray-500">
        <Link to="/" className="hover:text-indigo-600">Home</Link> /{' '}
        <Link to="/products" className="hover:text-indigo-600">Products</Link> /{' '}
        <span className="text-gray-900">{product.name}</span>
      </p>

      <div className="grid gap-10 rounded-[2rem] bg-white p-6 shadow-sm ring-1 ring-gray-100 md:grid-cols-2 md:p-10">
        <div>
          <div className="overflow-hidden rounded-3xl bg-gray-100">
            <img
              src={product.images?.[img] || PLACEHOLDER}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
              className="aspect-square w-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((src, i) => (
                <img key={src} src={src} alt="" onClick={() => setImg(i)}
                  className={`h-16 w-16 cursor-pointer rounded-xl object-cover ${i === img ? 'ring-2 ring-indigo-600' : 'opacity-70'}`} />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <span className="w-fit rounded-full bg-indigo-50 px-4 py-1 text-xs font-bold uppercase tracking-widest text-indigo-600">
            {product.category?.name}
          </span>
          <h1 className="mt-4 text-4xl font-black leading-tight">{product.name}</h1>
          <p className="mt-4 text-4xl font-extrabold text-indigo-600">₹{product.price}</p>
          <p className="mt-1 text-xs text-gray-500">Inclusive of taxes. Free delivery above ₹999.</p>

          <p className={`mt-4 inline-flex w-fit items-center gap-2 rounded-full px-4 py-1 text-sm font-semibold ${out ? 'bg-red-50 text-red-600' : 'bg-emerald-50 text-emerald-700'}`}>
            {out ? 'Out of stock' : `In stock (${product.stock} available)`}
          </p>

          <p className="mt-5 leading-relaxed text-gray-600">{product.description}</p>

          {product.variants?.length > 0 && (
            <label className="mt-5 block text-sm font-semibold">
              Variant
              <select className="mt-1 block w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm"
                value={variantIdx} onChange={(e) => setVariantIdx(Number(e.target.value))}>
                {product.variants.map((v, i) => <option key={i} value={i}>{v.size} / {v.color}</option>)}
              </select>
            </label>
          )}

          {(!user || isCustomer) && (
            <div className="mt-8 space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-full border border-gray-200">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={out}
                    className="h-11 w-11 text-xl hover:text-indigo-600">−</button>
                  <span className="w-8 text-center font-bold">{qty}</span>
                  <button onClick={() => setQty(Math.min(product.stock, qty + 1))} disabled={out}
                    className="h-11 w-11 text-xl hover:text-indigo-600">+</button>
                </div>
                <button onClick={addToCart} disabled={out || busy}
                  className="flex-1 rounded-full bg-gradient-to-r from-indigo-600 to-fuchsia-600 py-3.5 font-bold text-white shadow-lg transition hover:opacity-90 disabled:opacity-50">
                  {busy ? 'Adding...' : '🛒 Add to cart'}
                </button>
              </div>
              <button onClick={addToWishlist}
                className="w-full rounded-full border-2 border-gray-200 py-3 font-semibold transition hover:border-pink-300 hover:bg-pink-50">
                ♡ Add to wishlist
              </button>
            </div>
          )}

          <div className="mt-8 grid grid-cols-3 gap-3 border-t pt-6 text-center text-xs text-gray-500">
            <p><span className="block text-2xl">🚚</span>Fast delivery</p>
            <p><span className="block text-2xl">🔒</span>Secure checkout</p>
            <p><span className="block text-2xl">↩️</span>Easy cancel</p>
          </div>
        </div>
      </div>
    </div>
  );
}