export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  return (
    <div className="mt-6 flex items-center justify-center gap-3">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)}
        className="rounded border bg-white px-3 py-1 disabled:opacity-40">Prev</button>
      <span className="text-sm">Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)}
        className="rounded border bg-white px-3 py-1 disabled:opacity-40">Next</button>
    </div>
  );
}