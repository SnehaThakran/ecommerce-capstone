export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-24">
      <div className="h-10 w-10 animate-spin rounded-full border-2 border-sand border-t-forest" />
      <p className="font-display text-sm italic text-ink/50">Loading...</p>
    </div>
  );
}