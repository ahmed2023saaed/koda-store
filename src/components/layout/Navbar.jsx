import { Link, NavLink } from "react-router-dom";
import { Heart, Menu, Moon, Sun, Search, ShoppingCart, User, X } from "lucide-react";

import { useAuthStore, useCartStore, useUiStore } from "../../store";
import { ROUTES } from "../../config/routes";

const navLinks = [
  { to: ROUTES.PRODUCTS, label: "Products" },
  { to: ROUTES.WISHLIST, label: "Wishlist" },
  { to: ROUTES.MY_ORDERS, label: "Orders" },
];

export default function Navbar() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useUiStore();
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2" onClick={closeMobileNav}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-sm font-bold text-white">OS</span>
          <span className="text-lg font-semibold text-slate-900">OnlineStore</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${isActive ? "text-brand-600" : "text-slate-600 hover:text-slate-900"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-3">
          <button type="button" className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Search">
            <Search className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-lg p-2 text-slate-600 transition-colors hover:bg-slate-100"
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
            title={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? (
              <Sun className="h-5 w-5" />
            ) : (
              <Moon className="h-5 w-5" />
            )}
          </button>

          <Link to={ROUTES.WISHLIST} className="rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Wishlist">
            <Heart className="h-5 w-5" />
          </Link>

          <Link to={ROUTES.CART} className="relative rounded-lg p-2 text-slate-600 hover:bg-slate-100" aria-label="Cart">
            <ShoppingCart className="h-5 w-5" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-brand-600 px-1 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            to={isAuthenticated ? ROUTES.PROFILE : ROUTES.LOGIN}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100"
            aria-label="Profile"
          >
            <User className="h-5 w-5" />
          </Link>

          <button
            type="button"
            onClick={toggleMobileNav}
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 md:hidden"
            aria-label="Menu"
          >
            {mobileNavOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav className="border-t border-slate-200 bg-white md:hidden">
          <div className="mx-auto max-w-7xl px-4 py-3">
            {navLinks.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={closeMobileNav}
                className={({ isActive }) =>
                  `block py-2 text-sm font-medium ${isActive ? "text-brand-600" : "text-slate-700"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}