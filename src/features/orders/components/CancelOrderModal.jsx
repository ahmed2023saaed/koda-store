
// import { AlertTriangle, X } from "lucide-react";

// function CancelOrderModal({
//   isOpen,
//   onClose,
//   onConfirm,
//   isLoading = false,
// }) {
//   if (!isOpen) return null;

//   return (
//     <div
//       className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
//       onClick={isLoading ? undefined : onClose}
//     >
//       <div
//         role="dialog"
//         aria-modal="true"
//         aria-labelledby="cancel-order-title"
//         className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
//         onClick={(event) => event.stopPropagation()}
//       >
//         <div className="mb-5 flex items-center justify-between">
//           <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50">
//             <AlertTriangle size={24} className="text-red-600" />
//           </div>

//           <button
//             type="button"
//             onClick={onClose}
//             disabled={isLoading}
//             aria-label="Close dialog"
//             className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed"
//           >
//             <X size={20} />
//           </button>
//         </div>

//         <h2
//           id="cancel-order-title"
//           className="text-lg font-bold text-gray-900"
//         >
//           Cancel Order?
//         </h2>

//         <p className="mt-2 text-sm leading-6 text-gray-500">
//           Are you sure you want to cancel this order? This action cannot
//           be undone.
//         </p>

//         <div className="mt-7 flex justify-end gap-3">
//           <button
//             type="button"
//             onClick={onClose}
//             disabled={isLoading}
//             className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
//           >
//             Keep Order
//           </button>

//           <button
//             type="button"
//             onClick={onConfirm}
//             disabled={isLoading}
//             className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
//           >
//             {isLoading ? "Cancelling..." : "Cancel Order"}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default CancelOrderModal;

import { AlertTriangle, X } from "lucide-react";

function CancelOrderModal({
  isOpen,
  onClose,
  onConfirm,
  isLoading = false,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4"
      onClick={isLoading ? undefined : onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="cancel-order-title"
        className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl dark:bg-slate-900"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-50 dark:bg-red-900/20">
            <AlertTriangle
              size={24}
              className="text-red-600 dark:text-red-400"
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            aria-label="Close dialog"
            className="rounded-lg p-2 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 disabled:cursor-not-allowed dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X size={20} />
          </button>
        </div>

        <h2
          id="cancel-order-title"
          className="text-lg font-bold text-gray-900 dark:text-white"
        >
          Cancel Order?
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-slate-400">
          Are you sure you want to cancel this order? This action cannot
          be undone.
        </p>

        <div className="mt-7 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isLoading}
            className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-600 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            Keep Order
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={isLoading}
            className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-red-600 dark:hover:bg-red-500"
          >
            {isLoading ? "Cancelling..." : "Cancel Order"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default CancelOrderModal;

