import { Link, NavLink } from "react-router-dom";
import {
  Heart,
  Menu,
  Moon,
  Search,
  ShoppingCart,
  Sun,
  User,
  X,
} from "lucide-react";
import useWishlistStore from "../../store/wishlistStore";

import logo from "../../assets/KodaLogo.png";
import { useAuthStore, useCartStore, useUiStore } from "../../store";
import { ROUTES } from "../../config/routes";

const navLinks = [
  { to: ROUTES.HOME, label: "Home", end: true },
  { to: ROUTES.PRODUCTS, label: "Shop" },
  { to: ROUTES.MY_ORDERS, label: "My Orders" },
  { to: ROUTES.WISHLIST, label: "Wishlist" },
];

const roundBtn =
  "rounded-full border border-slate-200 bg-slate-50/80 p-2 text-slate-600 shadow-sm transition-colors hover:bg-white hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400";

const pillClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
    isActive
      ? "bg-indigo-600 text-white shadow-sm"
      : "text-slate-600 hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
  }`;

export default function Navbar() {
  const itemCount = useCartStore((s) => s.getItemCount());
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useUiStore();
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);
  const wishlistCount = useWishlistStore((s) => s.products.length);

  const profileTo = isAuthenticated ? ROUTES.PROFILE : ROUTES.LOGIN;
  const profileLabel = isAuthenticated
    ? user?.name?.split(" ")[0] || "Account"
    : "Login";

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to={ROUTES.HOME}
          onClick={closeMobileNav}
          className="flex min-w-0 items-center"
        >
          <img
            src={logo}
            alt="Koda Store logo"
            className="h-8 w-auto object-contain sm:h-12"
          />
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={pillClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className={`hidden sm:block ${roundBtn}`}
            aria-label="Search"
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={toggleTheme}
            className={roundBtn}
            aria-label={
              theme === "dark" ? "Switch to light mode" : "Switch to dark mode"
            }
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <Link
            to={ROUTES.WISHLIST}
            className={`relative ${roundBtn}`}
            aria-label="Wishlist"
          >
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            to={ROUTES.CART}
            className={`relative ${roundBtn}`}
            aria-label="Cart"
          >
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-indigo-600 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          <Link
            to={profileTo}
            className={`hidden items-center gap-2 px-3 md:flex ${roundBtn}`}
          >
            <User className="h-4 w-4" />
            <span className="text-sm font-medium">{profileLabel}</span>
          </Link>

          <button
            type="button"
            onClick={toggleMobileNav}
            className={`md:hidden ${roundBtn}`}
            aria-label={mobileNavOpen ? "Close menu" : "Open menu"}
          >
            {mobileNavOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav className="border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {[...navLinks, { to: profileTo, label: profileLabel }].map((l) => (
              <NavLink
                key={l.label}
                to={l.to}
                end={l.end}
                onClick={closeMobileNav}
                className={pillClass}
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
