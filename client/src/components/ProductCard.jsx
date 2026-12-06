import { Link } from 'react-router-dom';

const PLACEHOLDER =
  'data:image/svg+xml;base64,' +
  btoa(
    '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="750"><rect width="600" height="750" fill="#e9e0d2"/><text x="300" y="380" font-size="26" font-family="Georgia" fill="#8a7f6e" text-anchor="middle">Photo coming soon</text></svg>'
  );

export default function ProductCard({ product }) {
  const out = product.stock < 1;
  const low = !out && product.stock <= 5;

  return (
    <Link
      to={`/products/${product._id}`}
      className="fade-up group block transition duration-300 hover:-translate-y-1.5"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-sand">
        <img
          src={product.images?.[0] || PLACEHOLDER}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = PLACEHOLDER;
          }}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
        />
        {out && (
          <span className="absolute left-3 top-3 rounded-full bg-ink px-3 py-1 text-[11px] font-medium text-cream">
            Sold out
          </span>
        )}
        {low && (
          <span className="absolute left-3 top-3 rounded-full bg-clay px-3 py-1 text-[11px] font-medium text-white">
            Only {product.stock} left
          </span>
        )}
        <span className="absolute inset-x-3 bottom-3 translate-y-3 rounded-full bg-cream py-2 text-center text-xs font-semibold text-ink opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100">
          View details
        </span>
      </div>
      <div className="mt-3 flex items-start justify-between gap-3 px-1">
        <div className="min-w-0">
          <p className="text-[11px] font-medium uppercase tracking-widest text-ink/50">{product.category?.name}</p>
          <h3 className="mt-0.5 truncate font-display text-lg font-semibold">{product.name}</h3>
        </div>
        <p className="pt-4 text-base font-semibold text-forest">₹{product.price}</p>
      </div>
    </Link>
  );
}