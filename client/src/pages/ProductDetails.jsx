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
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750"><rect width="600" height="750" fill="#e9e0d2"/><text x="300" y="380" font-size="26" font-family="Georgia" fill="#8a7f6e" text-anchor="middle">Photo coming soon</text></svg>'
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
        <Link to="/products" className="mt-5 inline-block text-sm font-semibold underline decoration-clay decoration-2 underline-offset-8">
          Back to products
        </Link>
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
      <p className="mb-8 text-sm text-ink/50">
        <Link to="/" className="hover:text-ink">Home</Link> /{' '}
        <Link to="/products" className="hover:text-ink">Shop</Link> /{' '}
        <span className="text-ink">{product.name}</span>
      </p>

      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl bg-sand">
            <img
              src={product.images?.[img] || PLACEHOLDER}
              alt={product.name}
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src = PLACEHOLDER;
              }}
              className="aspect-[4/5] w-full object-cover"
            />
          </div>
          {product.images?.length > 1 && (
            <div className="mt-3 flex gap-2">
              {product.images.map((src, i) => (
                <img key={src} src={src} alt="" onClick={() => setImg(i)}
                  className={`h-16 w-16 cursor-pointer rounded-xl object-cover ${i === img ? 'ring-2 ring-forest' : 'opacity-60'}`} />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-clay">{product.category?.name}</p>
          <h1 className="mt-3 font-display text-5xl font-semibold leading-tight">{product.name}</h1>
          <p className="mt-5 font-display text-4xl font-semibold text-forest">₹{product.price}</p>
          <p className="mt-1 text-xs text-ink/50">Free delivery above ₹999.</p>

          <p className={`mt-5 w-fit rounded-full px-4 py-1 text-xs font-semibold ${out ? 'bg-clay/15 text-clay' : 'bg-forest/10 text-forest'}`}>
            {out ? 'Out of stock' : `In stock · ${product.stock} available`}
          </p>

          <p className="mt-6 max-w-md leading-relaxed text-ink/65">{product.description}</p>

          {product.variants?.length > 0 && (
            <label className="mt-6 block max-w-xs text-sm font-semibold">
              Variant
              <select className="mt-1 block w-full rounded-full border border-ink/15 bg-white/70 px-5 py-3 text-sm"
                value={variantIdx} onChange={(e) => setVariantIdx(Number(e.target.value))}>
                {product.variants.map((v, i) => <option key={i} value={i}>{v.size} / {v.color}</option>)}
              </select>
            </label>
          )}

          {(!user || isCustomer) && (
            <div className="mt-9 space-y-3">
              <div className="flex items-center gap-4">
                <div className="flex items-center rounded-full border border-ink/20">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} disabled={out}
                    className="h-12 w-12 text-xl hover:text-clay">−</button>
                  <span className="w-8 text-center font-semibold">{qty}</span>
                  <button onClick={() => setQty(Math.min(product.stock, qty + 1))} disabled={out}
                    className="h-12 w-12 text-xl hover:text-clay">+</button>
                </div>
                <button onClick={addToCart} disabled={out || busy}
                  className="flex-1 rounded-full bg-ink py-4 text-sm font-semibold text-cream transition hover:bg-forest disabled:opacity-40">
                  {busy ? 'Adding...' : 'Add to cart'}
                </button>
              </div>
              <button onClick={addToWishlist}
                className="w-full rounded-full border border-ink/20 py-3.5 text-sm font-semibold transition hover:bg-sand">
                ♡ Save to wishlist
              </button>
            </div>
          )}

          <div className="mt-10 grid grid-cols-3 gap-3 border-t border-sand pt-6 text-center text-xs text-ink/55">
            <p>Fast delivery</p>
            <p>Secure checkout</p>
            <p>Easy cancellation</p>
          </div>
        </div>
      </div>
    </div>
  );
}