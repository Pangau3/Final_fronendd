export default function Modal({ open, onClose, children }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded p-6 w-full max-w-md relative">
        <button
          onClick={onClose}
          className="absolute top-2 right-2 px-2 py-1 text-white bg-red-500 rounded"
        >
          X
        </button>
        {children}
      </div>
    </div>
  );
}
