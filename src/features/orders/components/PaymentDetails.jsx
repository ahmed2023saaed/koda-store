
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
    <section className="rounded-xl border border-gray-200 bg-white p-5">
      <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-gray-900">
        <CreditCard size={21} className="text-blue-700" />
        Payment
      </h3>

      <p className="text-sm text-gray-600">{formattedMethod}</p>

      <div className="my-5 border-t border-gray-200" />

      <div className="flex items-center justify-between gap-4">
        <span className="text-base font-bold text-gray-900">Total</span>

        <span className="text-lg font-bold text-gray-900">
          {formatPrice(totalPrice)}
        </span>
      </div>

      <div className="my-5 border-t border-gray-200" />

      <div>
        <p className="text-xs text-gray-500">Placed on</p>
        <p className="mt-1 text-sm font-medium text-gray-800">
          {formatDate(createdAt)}
        </p>
      </div>
    </section>
  );
}

export default PaymentDetails;
