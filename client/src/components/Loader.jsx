export default function Loader() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20">
      <div className="h-12 w-12 animate-spin rounded-full border-4 border-indigo-100 border-t-indigo-600" />
      <p className="text-sm text-gray-400">Loading...</p>
    </div>
  );
}