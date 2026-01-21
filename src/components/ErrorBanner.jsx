export default function ErrorBanner({ message, onClose }) {
  if (!message) return null;

  return (
    <div className="mb-4 rounded border border-red-400 bg-red-100 px-4 py-3 text-red-700">
      <div className="flex items-center justify-between">
        <span>{message}</span>
        <button
          onClick={onClose}
          className="ml-4 font-bold text-red-700"
        >
          ✕
        </button>
      </div>
    </div>
  );
}
