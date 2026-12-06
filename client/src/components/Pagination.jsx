export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const btn =
    'rounded-full border border-gray-200 bg-white px-5 py-2 text-sm font-medium transition hover:border-indigo-500 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40';
  return (
    <div className="mt-10 flex items-center justify-center gap-4">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className={btn}>
        ← Prev
      </button>
      <span className="text-sm text-gray-500">
        Page <b className="text-gray-900">{page}</b> of {pages}
      </span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)} className={btn}>
        Next →
      </button>
    </div>
  );
}