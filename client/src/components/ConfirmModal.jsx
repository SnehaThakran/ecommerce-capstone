export default function ConfirmModal({ open, title, message, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/50 px-4 backdrop-blur-sm">
      <div className="fade-up w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl">
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-2xl">⚠️</div>
        <h2 className="text-xl font-bold">{title}</h2>
        <p className="mt-2 text-sm text-gray-500">{message}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button onClick={onCancel} className="rounded-full border border-gray-200 px-5 py-2 text-sm font-medium hover:bg-gray-50">
            Cancel
          </button>
          <button onClick={onConfirm} className="rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white hover:bg-red-700">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
