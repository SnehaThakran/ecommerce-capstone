export default function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 px-4 backdrop-blur-sm">
      <div className="fade-up w-full max-w-sm rounded-3xl bg-cream p-8 shadow-2xl">
        <h2 className="font-display text-2xl font-semibold">{title}</h2>
        <p className="mt-2 text-sm text-ink/60">{message}</p>
        <div className="mt-7 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-full border border-ink/20 px-5 py-2 text-sm font-medium hover:bg-sand">
            Cancel
          </button>
          <button onClick={onConfirm} className="rounded-full bg-clay px-5 py-2 text-sm font-semibold text-white hover:opacity-90">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}