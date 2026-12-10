import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { Heart, Menu, Moon, Search, ShoppingCart, Sun, User, X } from "lucide-react";

import logo from "../../assets/KodaLogo.png";
import { useAuthStore, useCartStore, useUiStore } from "../../store";
import useWishlistStore from "../../store/wishlistStore";
import { ROUTES } from "../../config/routes";

const navLinks = [
  { to: ROUTES.HOME, label: "Home", end: true },
  { to: ROUTES.PRODUCTS, label: "Shop" },
  { to: ROUTES.MY_ORDERS, label: "My Orders" },
  { to: ROUTES.WISHLIST, label: "Wishlist" },
];

const roundBtn =
  "rounded-full border border-slate-200 bg-slate-50/80 p-2 text-slate-600 shadow-sm transition-colors hover:bg-white hover:text-indigo-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400";

const badgeClass =
  "absolute -right-0.5 -top-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-indigo-600 px-1 text-[10px] font-bold text-white";

const pillClass = ({ isActive }) =>
  `whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all ${
    isActive
      ? "bg-indigo-600 text-white shadow-sm"
      : "text-slate-600 hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
  }`;

// Search field (input + X). Escape or X closes it.
function SearchBox({ value, onChange, onSubmit, onClear, autoFocus = false, fill = false }) {
  return (
    <form onSubmit={onSubmit} className={`flex items-center ${fill ? "w-full" : ""}`}>
      <input
        type="text"
        value={value}
        autoFocus={autoFocus}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Escape" && onClear()}
        placeholder="Search..."
        className={`rounded-full border-0 bg-transparent px-3 py-1.5 text-sm text-slate-700 outline-none focus:ring-0 dark:text-slate-200 ${
          fill ? "min-w-0 flex-1" : "w-36 sm:w-40"
        }`}
      />
      <button
        type="button"
        onClick={onClear}
        aria-label="Close search"
        className="mr-1 cursor-pointer rounded-full p-1.5 text-slate-500 hover:bg-white hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-white"
      >
        <X className="h-4 w-4" />
      </button>
    </form>
  );
}

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const itemCount = useCartStore((s) => s.getItemCount());
  const wishlistCount = useWishlistStore((s) => s.products.length);
  const user = useAuthStore((s) => s.user);
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated);
  const { mobileNavOpen, toggleMobileNav, closeMobileNav } = useUiStore();
  const theme = useUiStore((s) => s.theme);
  const toggleTheme = useUiStore((s) => s.toggleTheme);

  const profileTo = isAuthenticated ? ROUTES.PROFILE : ROUTES.LOGIN;
  const profileLabel = isAuthenticated ? user?.name?.split(" ")[0] || "Account" : "Login";

  // If the shop page has an active search (e.g. after a refresh), show it
  useEffect(() => {
    if (location.pathname !== ROUTES.PRODUCTS) return;

    const term = new URLSearchParams(location.search).get("search") || "";
    setQuery(term);
    if (term) setSearchOpen(true);
  }, [location.pathname, location.search]);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return;

    navigate(`${ROUTES.PRODUCTS}?search=${encodeURIComponent(q)}`);
    closeMobileNav();
  };

  const clearSearch = () => {
    setQuery("");

    // If a search is active in the URL, remove it (keep other filters)
    if (location.pathname === ROUTES.PRODUCTS) {
      const params = new URLSearchParams(location.search);
      if (params.has("search")) {
        params.delete("search");
        const qs = params.toString();
        navigate(qs ? `${ROUTES.PRODUCTS}?${qs}` : ROUTES.PRODUCTS);
      }
    }
  };

  const closeSearch = () => {
    clearSearch();
    setSearchOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to={ROUTES.HOME} onClick={closeMobileNav} className="flex min-w-0 items-center">
          <img src={logo} alt="Koda Store logo" className="h-8 w-auto object-contain sm:h-12" />
        </Link>

        <nav className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50/80 p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 md:flex">
          {navLinks.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={pillClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-1.5">
          <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50/80 p-1 shadow-sm dark:border-slate-800 dark:bg-slate-900/80 sm:flex">
            {searchOpen ? (
              <SearchBox
                autoFocus
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                onClear={closeSearch}
              />
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                aria-label="Search"
                className="cursor-pointer rounded-full p-2 text-slate-600 transition-colors hover:bg-white hover:text-indigo-600 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-indigo-400"
              >
                <Search className="h-4 w-4" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={toggleTheme}
            className={roundBtn}
            aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <Link to={ROUTES.WISHLIST} className={`relative ${roundBtn}`} aria-label="Wishlist">
            <Heart className="h-4 w-4" />
            {wishlistCount > 0 && <span className={badgeClass}>{wishlistCount}</span>}
          </Link>

          <Link to={ROUTES.CART} className={`relative ${roundBtn}`} aria-label="Cart">
            <ShoppingCart className="h-4 w-4" />
            {itemCount > 0 && <span className={badgeClass}>{itemCount}</span>}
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
            {mobileNavOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileNavOpen && (
        <nav className="border-t border-slate-200 bg-white md:hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
            {/* The header search is hidden on phones, so it lives in the menu */}
            <div className="mb-2 flex items-center rounded-full border border-slate-200 bg-slate-50/80 p-1 shadow-sm sm:hidden dark:border-slate-800 dark:bg-slate-900/80">
              <SearchBox
                fill
                value={query}
                onChange={setQuery}
                onSubmit={handleSearch}
                onClear={clearSearch}
              />
            </div>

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