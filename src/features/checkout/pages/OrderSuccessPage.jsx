import { Check, PackageCheck, ShoppingBag, Truck } from "lucide-react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

const formatOrderId = (id = "") => `#${String(id).slice(-8).toUpperCase()}`;

export default function OrderSuccessPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const order = state?.order;

  return (
    <main className="min-h-[70vh] bg-slate-50 px-4 py-12 sm:py-16">
      <section className="mx-auto max-w-xl text-center">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100">
          <Check aria-hidden="true" className="h-10 w-10 text-emerald-600" strokeWidth={3} />
        </div>

        <h1 className="mt-6 text-3xl font-bold tracking-tight text-slate-800 sm:text-4xl">
          Order placed successfully!
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
          Thank you for your order. We&apos;ve received it and will send a confirmation email with your order details.
        </p>

        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 text-left shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-wide text-slate-400">Order number</p>
              <p className="mt-1 font-semibold text-slate-800">{formatOrderId(id)}</p>
            </div>
            <PackageCheck aria-hidden="true" className="h-8 w-8 text-violet-600" />
          </div>

          <div className="grid grid-cols-2 gap-4 pt-5 text-sm">
            <div>
              <p className="text-slate-400">Payment method</p>
              <p className="mt-1 font-medium capitalize text-slate-700">{order?.paymentMethod || "Cash"}</p>
            </div>
            <div>
              <p className="text-slate-400">Order total</p>
              <p className="mt-1 font-medium text-slate-700">
                {order?.totalPrice ?? order?.total ?? "—"}{order?.totalPrice != null || order?.total != null ? " EGP" : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-7 rounded-xl border border-violet-100 bg-violet-50 px-5 py-4 text-left">
          <div className="flex gap-3">
            <Truck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-violet-600" />
            <div>
              <p className="text-sm font-semibold text-slate-800">What happens next?</p>
              <p className="mt-1 text-sm leading-5 text-slate-600">We&apos;ll prepare your order and notify you as soon as it&apos;s on its way.</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={() => navigate(`/orders/${id}`)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-violet-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-violet-700"
          >
            <PackageCheck aria-hidden="true" className="h-4 w-4" />
            Track My Order
          </button>
          <button
            type="button"
            onClick={() => navigate("/products")}
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-violet-300 hover:text-violet-700"
          >
            <ShoppingBag aria-hidden="true" className="h-4 w-4" />
            Continue Shopping
          </button>
        </div>
      </section>
    </main>
  );
}
