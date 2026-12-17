

import { useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { Heart, ShoppingCart, Star } from "lucide-react";

import useAddCartItem from "../../features/cart/hooks/useAddCartItem";
import useWishlist from "../../features/wishlist/hooks/useWishlist";
import useAddWishlistItem from "../../features/wishlist/hooks/useAddWishlistItem";
import useRemoveWishlistItem from "../../features/wishlist/hooks/useRemoveWishlistItem";
import { useAuthStore } from "../../store";

const formatPrice = (n) => `EGP ${Number(n).toLocaleString("en-US")}`;

function ProductCard({ product }) {
  const addCartMutation = useAddCartItem();
  const [adding, setAdding] = useState(false);

  // Authentication
  const user = useAuthStore((state) => state.user);
  const isAuthenticated = useAuthStore(
    (state) => state.isAuthenticated
  );

  const userId = user?._id ?? user?.id;

  // Backend wishlist
  const { data: wishlistData } = useWishlist(
    isAuthenticated ? userId : null
  );

  const addWishlistMutation = useAddWishlistItem();
  const removeWishlistMutation = useRemoveWishlistItem();

  const wishlistProducts = wishlistData?.wishlist?.products ?? [];

  const wishlisted = wishlistProducts.some(
    (item) => String(item._id) === String(product._id)
  );

  const wishlistPending =
    addWishlistMutation.isPending ||
    removeWishlistMutation.isPending;

  const inStock = product.stock > 0;

  const hasDiscount =
    product.discountPrice && product.discountPrice < product.price;

  const currentPrice = hasDiscount
    ? product.discountPrice
    : product.price;

  const discountPercent = hasDiscount
    ? Math.round(
        ((product.price - product.discountPrice) / product.price) * 100
      )
    : 0;

  const rating = Math.round(product.averageRating || 0);

  const imageUrl =
    product.images?.[0]?.url ||
    product.images?.[0] ||
    product.image;

  const handleAddToCart = async () => {
    if (adding) return;

    setAdding(true);

    try {
      await addCartMutation.mutateAsync({
        productId: product._id,
        quantity: 1,
      });

      toast.success("Added to cart");
    } catch (err) {
      toast.error(err?.message || "Could not add to cart");
    } finally {
      setAdding(false);
    }
  };

  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      toast.error("Please log in to manage your wishlist.");
      return;
    }

    if (wishlistPending) return;

    const mutation = wishlisted
      ? removeWishlistMutation
      : addWishlistMutation;

    mutation.mutate(product._id, {
      onSuccess: () => {
        toast.success(
          wishlisted
            ? "Removed from wishlist"
            : "Added to wishlist"
        );
      },
      onError: (error) => {
        toast.error(
          error?.data?.message ||
            error?.message ||
            "Couldn't update wishlist"
        );
      },
    });
  };

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-surface-border bg-white transition-all duration-300 hover:shadow-lg dark:border-slate-700 dark:bg-surface-card">
      <div className="relative aspect-[4/5] overflow-hidden bg-linear-to-br from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-900">
        <Link to={`/products/${product._id}`} className="block h-full w-full">
          <img
            src={imageUrl}
            alt={product.name}
            className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105 sm:p-6"
          />
        </Link>

        <span className="pointer-events-none absolute left-3 top-3 inline-flex items-center rounded-full bg-indigo-100 px-2.5 py-0.5 text-xs font-medium text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-300">
          {product.category}
        </span>

        {hasDiscount && (
          <span className="pointer-events-none absolute right-12 top-3 inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
            -{discountPercent}%
          </span>
        )}

        <button
          type="button"
          onClick={handleToggleWishlist}
          disabled={wishlistPending}
          aria-label={
            wishlisted ? "Remove from wishlist" : "Add to wishlist"
          }
          className={`absolute right-3 top-3 z-10 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-all disabled:cursor-wait disabled:opacity-60 ${
            wishlisted
              ? "bg-red-50 text-red-500 dark:bg-red-900/30"
              : "bg-white/80 text-slate-500 hover:text-red-500 dark:bg-slate-800/80"
          }`}
        >
          <Heart
            className={`h-4 w-4 ${
              wishlisted ? "fill-red-500" : ""
            }`}
          />
        </button>

        {!inStock && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/40">
            <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-sm font-medium text-red-700 dark:bg-red-900/30 dark:text-red-400">
              Out of Stock
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <Link
          to={`/products/${product._id}`}
          className="mb-2 line-clamp-2 text-sm font-medium text-slate-800 dark:text-slate-200"
        >
          {product.name}
        </Link>

        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map((star) => (
            <Star
              key={star}
              className={`h-4 w-4 ${
                star <= rating
                  ? "fill-amber-400 text-amber-400"
                  : "fill-slate-200 text-slate-200 dark:fill-slate-600 dark:text-slate-600"
              }`}
            />
          ))}

          <span className="ml-1 text-xs text-slate-500 dark:text-slate-400">
            ({product.numReviews || 0})
          </span>
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-x-2 pt-3">
          <span className="whitespace-nowrap text-lg font-bold text-indigo-600 dark:text-indigo-500">
            {formatPrice(currentPrice)}
          </span>

          {hasDiscount && (
            <span className="whitespace-nowrap text-sm text-slate-400 line-through">
              {formatPrice(product.price)}
            </span>
          )}
        </div>

        <button
          type="button"
          disabled={!inStock || adding}
          onClick={handleAddToCart}
          className={`mt-3 flex w-full items-center justify-center gap-2 rounded-lg py-2 text-sm font-medium transition-all ${
            inStock
              ? "cursor-pointer bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-70"
              : "cursor-not-allowed bg-slate-100 text-slate-400 dark:bg-slate-700"
          }`}
        >
          <ShoppingCart className="h-4 w-4" />
          {!inStock
            ? "Out of Stock"
            : adding
              ? "Adding..."
              : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;

