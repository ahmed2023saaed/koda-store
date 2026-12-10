import { Link } from "react-router-dom";
import { Sparkles } from "lucide-react";
import { ROUTES } from "../../../config/routes";

const gridPattern =
  "url(\"data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSA2MCAwIEwgMCAwIDAgNjAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA1KSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+\")";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-indigo-900 via-indigo-700 to-indigo-600 text-white">
      <div
        className="absolute inset-0 opacity-50"
        style={{ backgroundImage: gridPattern }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-20 md:py-32">
        <div className="max-w-2xl">
          <div className="mb-4 flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-indigo-100" />
            <span className="text-sm font-medium text-indigo-100">
              Premium Shopping Experience
            </span>
          </div>

          <h1 className="mb-6 text-4xl font-bold tracking-tight md:text-6xl">
            Shop the future, delivered today
          </h1>

          <p className="mb-8 max-w-lg text-lg text-indigo-100">
            Discover premium products at unbeatable prices. Fast delivery, easy
            returns, and exceptional quality.
          </p>

          <div className="flex flex-wrap gap-4">
            <Link
              to={ROUTES.PRODUCTS}
              className="rounded-lg bg-white px-6 py-3 font-semibold text-indigo-700 transition-colors hover:bg-indigo-50"
            >
              Shop Now
            </Link>
            <a
              href="#categories"
              className="rounded-lg border border-white/30 px-6 py-3 font-medium text-white transition-colors hover:bg-white/10"
            >
              View Categories
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}