export default function EmptyState({ message, children }) {
  return (
    <div className="fade-up mx-auto max-w-md rounded-3xl border border-sand bg-white/60 px-6 py-16 text-center">
      <p className="font-display text-5xl text-clay">∅</p>
      <p className="mt-4 font-display text-2xl font-semibold">{message}</p>
      {children}
    </div>
  );
}