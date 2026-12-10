import { Link } from "react-router-dom";
import { Globe, Heart, MessageCircle, Zap } from "lucide-react";
import { ROUTES } from "../../config/routes";

const quickLinks = [
  { to: ROUTES.PRODUCTS, label: "Shop" },
  { to: ROUTES.MY_ORDERS, label: "My Orders" },
  { to: ROUTES.WISHLIST, label: "Wishlist" },
  { to: ROUTES.PROFILE, label: "Profile" },
];

const socials = [
  { icon: Globe, label: "Website" },
  { icon: MessageCircle, label: "Chat" },
  { icon: Heart, label: "Favorites" },
];

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-surface-border bg-white dark:border-slate-700 dark:bg-surface-card">
      <div className="mx-auto max-w-7xl px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              to={ROUTES.HOME}
              className="mb-3 flex items-center gap-2 text-xl font-bold text-brand-600 dark:text-brand-500"
            >
              <Zap className="h-6 w-6" />
              <span>Koda Store</span>
            </Link>
            <p className="max-w-xs text-sm text-slate-500 dark:text-slate-400">
              Shop the future, delivered today. Premium products at the best prices
              with fast delivery across Egypt.
            </p>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-slate-800 dark:text-slate-200">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm text-slate-500 dark:text-slate-400">
              {quickLinks.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="transition-colors hover:text-brand-600">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-3 font-semibold text-slate-800 dark:text-slate-200">
              Follow Us
            </h4>
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, label }) => (
                <a
                  key={label}
                  href="#"
                  aria-label={label}
                  className="rounded-full bg-slate-100 p-2 text-slate-600 transition-colors hover:text-brand-600 dark:bg-slate-700 dark:text-slate-300"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

      <div className="mt-8 border-t border-surface-border pt-6 text-center text-sm text-slate-400 dark:border-slate-700">
  &copy; {new Date().getFullYear()} Koda Store. All rights reserved.
</div>
      </div>
    </footer>
  );
}