

export default function PaymentMethod({ value, onChange }) {
  const selected = value === "cash_on_delivery";
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-5 flex items-center gap-2 text-base font-semibold text-slate-800">
        <span className="text-lg text-violet-600">▣</span> Payment Method
      </h2>
      <label className={`flex cursor-pointer items-center gap-3 rounded-lg border p-4 transition ${
        selected ? "border-violet-500 bg-violet-50" : "border-slate-200 hover:border-violet-300"
      }`}>
        <input
          type="radio"
          name="paymentMethod"
          value="cash_on_delivery"
          checked={selected}
          onChange={() => onChange("cash_on_delivery")}
          className="h-4 w-4 accent-violet-600"
        />
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-violet-100 text-lg text-violet-600">▣</span>
        <span>
          <span className="block text-sm font-medium text-slate-800">Cash on Delivery</span>
          <span className="mt-0.5 block text-xs text-slate-500">Pay when you receive your order</span>
        </span>
      </label>
    </section>
  );
}
