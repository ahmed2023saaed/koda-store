

import { CreditCard } from "lucide-react";

const formatPrice = (price) =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency: "EGP",
  }).format(price ?? 0);

const formatDate = (date) => {
  if (!date) return "Not available";

  return new Intl.DateTimeFormat("en-EG", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
};

function PaymentDetails({ paymentMethod, totalPrice, createdAt }) {
  const formattedMethod = paymentMethod
    ? paymentMethod.charAt(0).toUpperCase() + paymentMethod.slice(1)
    : "Not provided";

  return (
    <section className="rounded-xl border border-gray-200 bg-white p-5 dark:border-slate-700 dark:bg-surface-card">
      <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900 dark:text-white">
        <CreditCard size={21} className="text-blue-700 dark:text-blue-400" />
        Payment
      </h3>

      <p className="text-sm text-gray-600 dark:text-slate-300">
        {formattedMethod}
      </p>

      <div className="my-5 border-t border-gray-200 dark:border-slate-700" />

      <div className="flex items-center justify-between gap-4">
        <span className="text-base font-bold text-gray-900 dark:text-white">
          Total
        </span>

        <span className="text-lg font-bold text-brand-600">
          {formatPrice(totalPrice)}
        </span>
      </div>

      

      <div>
        <p className="mt-4 text-xs text-gray-500 dark:text-slate-400">
          Placed on {formatDate(createdAt)}
        </p>

   
      </div>
    </section>
  );
}

export default PaymentDetails;

