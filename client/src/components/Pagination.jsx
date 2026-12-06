export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null;
  const btn =
    'rounded-full border border-ink/20 px-6 py-2 text-sm font-medium transition hover:bg-ink hover:text-cream disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-ink';
  return (
    <div className="mt-14 flex items-center justify-center gap-5">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className={btn}>← Prev</button>
      <span className="font-display text-sm italic text-ink/60">Page {page} of {pages}</span>
      <button disabled={page >= pages} onClick={() => onChange(page + 1)} className={btn}>Next →</button>
    </div>
  );
}