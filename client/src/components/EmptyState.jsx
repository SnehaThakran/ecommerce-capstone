export default function EmptyState({ message, children }) {
  return (
    <div className="fade-up mx-auto max-w-md rounded-3xl bg-white px-6 py-14 text-center shadow-sm ring-1 ring-gray-100">
      <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-indigo-50 text-3xl">
        🛍️
      </div>
      <p className="text-lg font-semibold text-gray-700">{message}</p>
      {children}
    </div>
  );
}