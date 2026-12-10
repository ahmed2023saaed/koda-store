import { Link } from "react-router-dom";
import { Cpu, ShoppingBag, Smartphone } from "lucide-react";
import { ROUTES } from "../../../config/routes";
import { capitalize, groupCategories } from "../utils/homeUtils";

const categoryIcons = {
  electronics: Cpu,
  phones: Smartphone,
};

export default function CategorySection({ products, isLoading }) {
  const categories = groupCategories(products);

  return (
    <section id="categories" className="mx-auto max-w-7xl px-4 py-16">
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-bold text-slate-800 md:text-3xl dark:text-slate-200">
          Shop by Category
        </h2>
        <p className="mt-2 text-slate-500 dark:text-slate-400">
          Browse our wide range of categories
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {isLoading &&
          [1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-36 animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800"
            />
          ))}

        {!isLoading &&
          categories.map(({ name, count }) => {
            const Icon = categoryIcons[name.toLowerCase()] || ShoppingBag;

            return (
              <Link
                key={name}
                to={`${ROUTES.PRODUCTS}?category=${encodeURIComponent(name)}`}
                className="group rounded-xl border border-surface-border bg-white p-6 text-center transition-all hover:border-indigo-500 hover:shadow-md dark:border-slate-700 dark:bg-surface-card"
              >
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 transition-colors group-hover:bg-indigo-100 dark:bg-indigo-900/20">
                  <Icon className="h-6 w-6 text-indigo-600" />
                </div>
                <h3 className="font-medium text-slate-800 dark:text-slate-200">
                  {capitalize(name)}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {count} {count === 1 ? "product" : "products"}
                </p>
              </Link>
            );
          })}
      </div>
    </section>
  );
}