import { Link } from 'react-router-dom';

const PLACEHOLDER =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600"><rect width="600" height="600" fill="#e2e8f0"/><text x="300" y="320" font-size="28" font-family="Arial" fill="#64748b" text-anchor="middle">Photo coming soon</text></svg>'
  );

export default function ProductCard({ product }) {
  const out = product.stock < 1;
  const low = !out && product.stock <= 5;

  return (
    <Link
      to={`/products/${product._id}`}
      className="fade-up group block overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-gray-100 transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:ring-indigo-100"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.images?.[0] || PLACEHOLDER}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = PLACEHOLDER;
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 transition group-hover:opacity-100" />
        {out && (
          <span className="absolute left-3 top-3 rounded-full bg-red-600 px-3 py-1 text-xs font-bold text-white shadow">
            Sold out
          </span>
        )}
        {low && (
          <span className="absolute left-3 top-3 rounded-full bg-amber-500 px-3 py-1 text-xs font-bold text-white shadow">
            Only {product.stock} left
          </span>
        )}
        <span className="absolute bottom-3 left-1/2 -translate-x-1/2 translate-y-4 rounded-full bg-white px-4 py-1.5 text-xs font-semibold text-indigo-700 opacity-0 shadow-lg transition group-hover:translate-y-0 group-hover:opacity-100">
          View details
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11px] font-bold uppercase tracking-widest text-indigo-500">{product.category?.name}</p>
        <h3 className="mt-1 truncate font-semibold text-gray-900">{product.name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <p className="text-xl font-extrabold text-gray-900">₹{product.price}</p>
          <span className={`text-xs font-medium ${out ? 'text-red-500' : 'text-emerald-600'}`}>
            {out ? 'Unavailable' : '● In stock'}
          </span>
        </div>
      </div>
    </Link>
  );
}