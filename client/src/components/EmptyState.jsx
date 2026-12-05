export default function EmptyState({ message, children }) {
  return (
    <div className="py-16 text-center text-gray-500">
      <p className="text-lg">{message}</p>
      {children}
    </div>
  );
}