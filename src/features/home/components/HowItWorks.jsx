import { CreditCard, ShoppingBag, Truck } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    title: "Browse Products",
    text: "Explore our wide range of premium products",
  },
  {
    icon: CreditCard,
    title: "Add to Cart",
    text: "Select your favorites and add them to your cart",
  },
  {
    icon: Truck,
    title: "Order & Receive",
    text: "Place your order and get it delivered to your doorstep",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-slate-50 py-16 dark:bg-surface-card/50">
      <div className="mx-auto max-w-7xl px-4">
        <h2 className="mb-12 text-center text-2xl font-bold text-slate-800 md:text-3xl dark:text-slate-200">
          How It Works
        </h2>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {steps.map(({ icon: Icon, title, text }) => (
            <div key={title} className="p-6 text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-100 dark:bg-indigo-900/30">
                <Icon className="h-8 w-8 text-indigo-600" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-slate-800 dark:text-slate-200">
                {title}
              </h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}