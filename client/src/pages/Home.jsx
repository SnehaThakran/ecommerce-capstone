import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div className="py-16 text-center">
      <h1 className="text-4xl font-bold">Welcome to ShopEasy</h1>
      <p className="mt-2 text-gray-600">Electronics, clothing, books and more.</p>
      <Link to="/products" className="mt-6 inline-block rounded bg-indigo-600 px-6 py-2 text-white">
        Shop now
      </Link>
    </div>
  );
}