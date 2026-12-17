

import { Link } from "react-router-dom";
import { Heart } from "lucide-react";

import ProductCard from "../../../components/common/ProductCard";
import { ROUTES } from "../../../config/routes";
import { useAuthStore } from "../../../store";
import useWishlist from "../hooks/useWishlist";

export default function WishlistPage() {
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const userId = user?._id ?? user?.id;

  const {
    data: wishlistData,
    isLoading,
    isError,
    error,
    refetch,
  } = useWishlist(isAuthenticated ? userId : null);

  const products = wishlistData?.wishlist?.products ?? [];

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-100">
        My Wishlist
      </h1>

      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        {products.length === 1
          ? "1 saved product"
          : `${products.length} saved products`}
      </p>

      {isLoading ? (
        <div className="mt-8 py-16 text-center text-slate-500 dark:text-slate-400">
          Loading your wishlist...
        </div>
      ) : isError ? (
        <div className="mt-8 rounded-xl border border-red-200 px-6 py-12 text-center dark:border-red-500/30">
          <p className="text-red-600 dark:text-red-400">
            {error?.message || "Couldn't load your wishlist."}
          </p>

          <button
            type="button"
            onClick={() => refetch()}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700"
          >
            Try again
          </button>
        </div>
      ) : products.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      ) : (
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed border-slate-300 px-6 py-16 text-center dark:border-slate-700">
          <Heart
            className="h-10 w-10 text-red-500"
            aria-hidden="true"
          />

          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Your wishlist is empty
          </h2>

          <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
            Save products you love to find them here.
          </p>

          <Link
            to={ROUTES.PRODUCTS}
            className="mt-6 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white hover:bg-brand-700"
          >
            Browse products
          </Link>
        </div>
      )}
    </div>
  );
}

