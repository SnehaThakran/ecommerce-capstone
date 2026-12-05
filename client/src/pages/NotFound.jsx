import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="py-20 text-center">
      <h1 className="text-5xl font-bold text-indigo-600">404</h1>
      <p className="mt-2 text-gray-600">This page does not exist.</p>
      <Link to="/" className="mt-4 inline-block rounded bg-indigo-600 px-4 py-2 text-white">
        Go home
      </Link>
    </div>
  );
}