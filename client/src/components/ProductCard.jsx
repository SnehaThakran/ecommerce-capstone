import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
  const out = product.stock < 1;
  return (
    <Link to={`/products/${product._id}`} className="block overflow-hidden rounded-lg bg-white shadow transition hover:shadow-md">
      <img src={product.images?.[0]} alt={product.name} className="h-48 w-full object-cover" loading="lazy" />
      <div className="p-3">
        <p className="text-xs text-gray-500">{product.category?.name}</p>
        <h3 className="truncate font-semibold">{product.name}</h3>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-bold text-indigo-600">₹{product.price}</span>
          <span className={`text-xs ${out ? 'text-red-600' : 'text-green-600'}`}>
            {out ? 'Out of stock' : 'In stock'}
          </span>
        </div>
      </div>
    </Link>
  );
}