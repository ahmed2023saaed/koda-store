
const money = (amount, currency = "EGP") =>
  new Intl.NumberFormat("en-EG", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(Number(amount || 0));

export default function OrderSummary({ summary, loading, submitting }) {
  const items = summary?.items || [];
  return (
    <aside className="h-fit rounded-xl border border-slate-200 bg-white p-5 shadow-sm lg:sticky lg:top-6">
      <h2 className="mb-5 text-base font-semibold text-slate-800">Order Summary</h2>

      {loading ? (
        <p className="py-6 text-sm text-slate-500">Loading your cart...</p>
      ) : items.length ? (
        <div className="mb-5 max-h-72 space-y-4 overflow-y-auto">
          {items.map((item) => (
            <div key={item.product._id} className="flex items-center gap-3">
              <img
                src={item.product.image || "/icons.svg"}
                alt={item.product.name}
                className="h-12 w-12 rounded-md border border-slate-100 object-cover"
              />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-slate-700">{item.product.name}</p>
                <p className="text-xs text-slate-400">x{item.quantity}</p>
              </div>
              <p className="whitespace-nowrap text-xs font-medium text-slate-700">
                {money(item.lineTotal, summary.currency)}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p className="mb-5 text-sm text-slate-500">Your cart is empty.</p>
      )}

      <div className="space-y-3 border-t border-slate-100 pt-4 text-sm">
        <div className="flex justify-between text-slate-600">
          <span>Subtotal</span><span>{money(summary?.subtotal, summary?.currency)}</span>
        </div>
        {summary?.discount > 0 && (
          <div className="flex justify-between text-emerald-600">
            <span>Discount</span><span>-{money(summary.discount, summary.currency)}</span>
          </div>
        )}
        <div className="flex justify-between text-slate-600">
          <span>Shipping</span><span>{summary?.shippingCost ? money(summary.shippingCost, summary.currency) : "Free"}</span>
        </div>
        <div className="flex justify-between text-slate-600">
          <span>Tax ({Math.round((summary?.taxRate ?? 0.14) * 100)}%)</span>
          <span>{money(summary?.tax, summary?.currency)}</span>
        </div>
        <div className="flex justify-between border-t border-slate-100 pt-3 font-semibold text-slate-800">
          <span>Total</span><span className="text-violet-700">{money(summary?.total, summary?.currency)}</span>
        </div>
      </div>

      <button
        type="submit"
        form="checkout-form"
        disabled={loading || submitting || !items.length}
        className="mt-5 w-full rounded-lg bg-violet-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {submitting ? "Placing Order..." : "Place Order"}
      </button>
    </aside>
  );
}
