// src/features/products/pages/ProductDetail.jsx
import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShoppingCart,
  Star,
  Trash2,
  User,
} from "lucide-react";
import api from "../../../config/api";
import * as stores from "../../../store";
import ProductCard from "../../../components/common/ProductCard";
import useWishlist from "../../wishlist/hooks/useWishlist";
import useAddWishlistItem from "../../wishlist/hooks/useAddWishlistItem";
import useRemoveWishlistItem from "../../wishlist/hooks/useRemoveWishlistItem";

/* ---------- API paths (change here if your backend differs) ---------- */

const reviewsUrl = (productId) => `/products/${productId}/reviews`;
const reviewUrl = (productId, reviewId) =>
  `/products/${productId}/reviews/${reviewId}`;

/* ---------- store helpers (safe if a store doesn't exist) ---------- */

const useAuth = stores.useAuthStore ?? (() => null);

function refreshCartStore() {
  const cart = stores.useCartStore?.getState?.();
  if (!cart) return;
  const loader =
    cart.fetchCart ??
    cart.loadCart ??
    cart.getCart ??
    cart.refreshCart ??
    cart.fetchCartItems;
  if (typeof loader === "function") loader.call(cart);
}

/* ---------- data helpers ---------- */

const money = (n) =>
  `EGP ${(Number(n) || 0).toLocaleString("en-US", {
    maximumFractionDigits: 2,
  })}`;

function normalizeProduct(raw) {
  const p = raw?.product ?? raw?.data ?? raw ?? {};

  const images = (p.images ?? [])
    .map((i) => (typeof i === "string" ? i : i?.url))
    .filter(Boolean);
  const single = p.image ?? p.thumbnail;
  if (!images.length && single)
    images.push(typeof single === "string" ? single : single?.url);

  const price = Number(p.price ?? 0);
  const oldPrice =
    Number(p.originalPrice ?? p.compareAtPrice ?? p.oldPrice ?? 0) || null;
  const discount =
    oldPrice && oldPrice > price ? Math.round((1 - price / oldPrice) * 100) : 0;

  const stock = p.stock ?? p.quantity ?? p.countInStock;
  const inStock =
    typeof p.inStock === "boolean"
      ? p.inStock
      : stock === undefined
        ? true
        : Number(stock) > 0;

  const reviews = Array.isArray(p.reviews) ? p.reviews : [];

  return {
    id: p._id ?? p.id,
    name: p.name ?? p.title ?? "Product",
    brand: typeof p.brand === "object" ? p.brand?.name : p.brand,
    category: typeof p.category === "object" ? p.category?.name : p.category,
    description: typeof p.description === "string" ? p.description : "",
    images,
    price,
    oldPrice,
    discount,
    inStock,
    maxQty: stock !== undefined && Number(stock) > 0 ? Number(stock) : 99,
    rating: Number(p.rating ?? p.averageRating ?? 0),
    reviewCount: Number(p.numReviews ?? p.reviewsCount ?? reviews.length ?? 0),
    reviews,
  };
}

/* ---------- small pieces ---------- */

function Stars({ value = 0, size = "w-5 h-5" }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          className={`${size} ${i <= Math.round(value)
            ? "fill-amber-400 text-amber-400"
            : "fill-slate-200 text-slate-200 dark:fill-slate-600 dark:text-slate-600"
            }`}
        />
      ))}
    </div>
  );
}

function StarPicker({ value, onChange }) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <button
          key={i}
          type="button"
          onClick={() => onChange(i)}
          aria-label={`${i} star${i > 1 ? "s" : ""}`}
          className="p-0.5"
        >
          <Star
            className={`h-6 w-6 transition-colors ${i <= value
              ? "fill-amber-400 text-amber-400"
              : "fill-slate-200 text-slate-200 dark:fill-slate-600 dark:text-slate-600"
              }`}
          />
        </button>
      ))}
    </div>
  );
}

/* ---------- gallery with arrows + thumbnails + swipe ---------- */

function Gallery({ images, name }) {
  const [active, setActive] = useState(0);
  const startX = useRef(null);

  useEffect(() => {
    setActive(0);
  }, [images]);
  const count = images.length;
  const go = (dir) => setActive((i) => (i + dir + count) % count);
  const image = images[active];

  const onTouchStart = (e) => {
    startX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e) => {
    if (startX.current === null || count < 2) return;
    const dx = e.changedTouches[0].clientX - startX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    startX.current = null;
  };

  return (
    <div>
      <div
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl border border-surface-border bg-white p-4 dark:border-slate-700 dark:bg-surface-card sm:aspect-[4/3] sm:p-6"
      >
        {image ? (
          <img
            src={image}
            alt={name}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <span className="text-sm text-slate-400">No image</span>
        )}

        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous image"
              className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next image"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/40 p-2 text-white hover:bg-black/60"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {count > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1">
          {images.map((src, i) => (
            <button
              key={src + i}
              type="button"
              onClick={() => setActive(i)}
              className={`h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 bg-white p-1 dark:bg-surface-card ${i === active
                ? "border-brand-600"
                : "border-surface-border dark:border-slate-700"
                }`}
            >
              <img src={src} alt="" className="h-full w-full object-contain" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- reviews: write + list + delete ---------- */

function Reviews({ productId, reviews, onChanged }) {
  const user = useAuth((s) => s?.user);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [sending, setSending] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const submit = async (e) => {
    e.preventDefault();
    if (!comment.trim()) {
      toast.error("Write a comment first");
      return;
    }
    setSending(true);
    try {
      await api.post(reviewsUrl(productId), {
        rating,
        comment: comment.trim(),
      });
      toast.success("Review added");
      setComment("");
      setRating(5);
      await onChanged();
    } catch (err) {
      toast.error(err?.data?.message || err?.message || "Couldn't add review");
    } finally {
      setSending(false);
    }
  };

  const remove = async (reviewId) => {
    setDeletingId(reviewId);
    try {
      await api.delete(reviewUrl(productId, reviewId));
      toast.success("Review deleted");
      await onChanged();
    } catch (err) {
      toast.error(
        err?.data?.message || err?.message || "Couldn't delete review"
      );
    } finally {
      setDeletingId(null);
    }
  };

  const canDelete = (r) => {
    if (!user) return false;
    if (user.role === "admin") return true;
    const owner = r.user?._id ?? r.user;
    return owner && String(owner) === String(user._id ?? user.id);
  };

  return (
    <div className="max-w-3xl space-y-8">
      <form
        onSubmit={submit}
        className="rounded-xl border border-surface-border bg-white p-5 dark:border-slate-700 dark:bg-surface-card"
      >
        <h3 className="mb-3 text-base font-semibold text-slate-800 dark:text-slate-100">
          Write a review
        </h3>
        <StarPicker value={rating} onChange={setRating} />
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          placeholder="Share your thoughts..."
          className="mt-3 w-full rounded-lg border border-surface-border bg-transparent p-3 text-sm text-slate-800 outline-none focus:border-brand-600 dark:border-slate-600 dark:text-slate-100"
        />
        <button
          type="submit"
          disabled={sending}
          className="mt-3 rounded-lg bg-brand-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-brand-700 disabled:opacity-50"
        >
          {sending ? "Sending..." : "Submit review"}
        </button>
      </form>

      {reviews.length === 0 ? (
        <p className="text-slate-500 dark:text-slate-400">
          No reviews yet. Be the first.
        </p>
      ) : (
        <ul className="divide-y divide-surface-border dark:divide-slate-700">
          {reviews.map((r, i) => {
            const id = r._id ?? r.id;
            return (
              <li key={id ?? i} className="flex items-start gap-3 py-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-600 dark:bg-brand-900/30">
                  <User className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                    {r.user?.name ?? r.name ?? "Customer"}
                  </p>
                  {r.createdAt && (
                    <p className="text-xs text-slate-400">
                      {new Date(r.createdAt).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                  )}
                  <div className="mt-1">
                    <Stars value={r.rating} size="w-4 h-4" />
                  </div>
                  <p className="mt-1 break-words text-sm text-slate-600 dark:text-slate-300">
                    {r.comment}
                  </p>
                </div>
                {id && canDelete(r) && (
                  <button
                    type="button"
                    onClick={() => remove(id)}
                    disabled={deletingId === id}
                    aria-label="Delete review"
                    className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-500 disabled:opacity-40 dark:hover:bg-red-500/10"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ---------- related products ---------- */

function RelatedProducts({ category, currentId }) {
  const { data } = useQuery({
    queryKey: ["related-products", category],
    enabled: Boolean(category),
    queryFn: () => api.get("/products", { params: { category, limit: 5 } }),
  });

  const items = (data?.products ?? [])
    .filter((p) => p._id !== currentId)
    .slice(0, 4);
  if (!items.length) return null;

  return (
    <section className="mt-12 sm:mt-16">
      <h2 className="mb-6 text-xl font-bold text-slate-800 dark:text-slate-200">
        Related Products
      </h2>
      <div className="-mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-6">
        {items.map((p) => (
          <div key={p._id} className="w-64 shrink-0 snap-start sm:w-auto">
            <ProductCard product={p} />
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------- page ---------- */

function ProductDetail() {
  const { id } = useParams();
  const queryClient = useQueryClient();

  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("description");
  const [adding, setAdding] = useState(false);
  // const liked = stores.useWishlistStore((state) => state.isWishlisted(id));
  // const toggleWishlist = stores.useWishlistStore((state) => state.toggleWishlist);
  const user = stores.useAuthStore((state) => state.user);
  const isAuthenticated = stores.useAuthStore(
    (state) => state.isAuthenticated
  );

  const userId = user?._id ?? user?.id;

  const { data: wishlistData } = useWishlist(
    isAuthenticated ? userId : null
  );

  const addWishlistMutation = useAddWishlistItem();
  const removeWishlistMutation = useRemoveWishlistItem();

  const wishlistProducts = wishlistData?.wishlist?.products ?? [];

  const liked = wishlistProducts.some(
    (item) => String(item._id) === String(id)
  );

  useEffect(() => {
    setQty(1);
    setTab("description");
  }, [id]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["product", id],
    queryFn: () => api.get(`/products/${id}`),
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-32">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-600 border-t-transparent" />
      </div>
    );
  }

  if (isError || !data) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <p className="mb-4 text-red-600 dark:text-red-400">
          We couldn't load this product.
        </p>
        <Link
          to="/products"
          className="rounded-lg bg-brand-600 px-6 py-2 text-sm font-medium text-white hover:bg-brand-700"
        >
          Back to shop
        </Link>
      </div>
    );
  }

  const product = normalizeProduct(data);
  const handleToggleWishlist = () => {
    if (!isAuthenticated) {
      toast.error("Please log in to manage your wishlist.");
      return;
    }

    const mutation = liked ? removeWishlistMutation : addWishlistMutation;

    mutation.mutate(product.id, {
      onSuccess: () => {
        toast.success(
          liked ? "Removed from wishlist" : "Added to wishlist"
        );
      },
      onError: (error) => {
        toast.error(
          error?.data?.message || error?.message || "Couldn't update wishlist"
        );
      },
    });
  };
  const refreshProduct = () =>
    queryClient.invalidateQueries({ queryKey: ["product", id] });

  const addToCart = async () => {
    setAdding(true);
    try {
      await api.post("/carts/items", { productId: product.id, quantity: qty });
      toast.success("Added to cart");

      // update the cart badge in the navbar
      refreshCartStore();
      queryClient.invalidateQueries({ queryKey: ["cart"] });
    } catch (err) {
      toast.error(err?.data?.message || err?.message || "Couldn't add to cart");
    } finally {
      setAdding(false);
    }
  };

  const reviewCount = product.reviews.length || product.reviewCount;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 animate-fade-in">
      <Link
        to="/products"
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition-colors hover:text-brand-600 dark:text-slate-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to shop
      </Link>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
        {/* Images */}
        <Gallery images={product.images} name={product.name} />

        {/* Info */}
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {product.brand && (
              <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-medium text-brand-700 dark:bg-brand-900/30 dark:text-brand-500">
                {product.brand}
              </span>
            )}
            {product.category && (
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-700 dark:text-slate-300">
                {product.category}
              </span>
            )}
          </div>

          <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-100 sm:text-3xl">
            {product.name}
          </h1>

          <div className="mt-4 flex items-center gap-3">
            <Stars value={product.rating} />
            <span className="text-sm text-slate-500 dark:text-slate-400">
              ({reviewCount})
            </span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-xs font-medium ${product.inStock
                ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                : "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400"
                }`}
            >
              {product.inStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-bold text-brand-600 dark:text-brand-500 sm:text-3xl">
              {money(product.price)}
            </span>
            {product.oldPrice && product.discount > 0 && (
              <>
                <span className="text-lg text-slate-400 line-through">
                  {money(product.oldPrice)}
                </span>
                <span className="rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-semibold text-red-700 dark:bg-red-900/30 dark:text-red-400">
                  -{product.discount}%
                </span>
              </>
            )}
          </div>

          {/* Quantity + actions */}
          <div className="mt-6 flex items-stretch gap-3">
            <div className="inline-flex shrink-0 items-center rounded-lg border border-surface-border dark:border-slate-600">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                className="px-3 py-3 text-slate-600 transition-colors hover:text-brand-600 disabled:opacity-40 dark:text-slate-300"
                aria-label="Decrease quantity"
              >
                <Minus className="h-4 w-4" />
              </button>
              <span className="w-10 text-center text-sm font-semibold text-slate-800 dark:text-slate-100">
                {qty}
              </span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(product.maxQty, q + 1))}
                disabled={qty >= product.maxQty}
                className="px-3 py-3 text-slate-600 transition-colors hover:text-brand-600 disabled:opacity-40 dark:text-slate-300"
                aria-label="Increase quantity"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={addToCart}
              disabled={!product.inStock || adding}
              className="flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-brand-600 px-4 py-3 text-sm font-medium text-white transition-all hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-50 sm:px-6"
            >
              <ShoppingCart className="h-4 w-4 shrink-0" />
              {!product.inStock
                ? "Out of Stock"
                : adding
                  ? "Adding..."
                  : "Add to Cart"}
            </button>

            <button
              type="button"
              onClick={handleToggleWishlist}
              aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}
              className="shrink-0 rounded-lg border border-red-200 px-3.5 text-red-500 transition-colors hover:bg-red-50 dark:border-red-500/40 dark:hover:bg-red-500/10"
            >
              <Heart className={`h-5 w-5 ${liked ? "fill-red-500" : ""}`} />
            </button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-10 sm:mt-12">
        <div className="flex gap-6 border-b border-surface-border dark:border-slate-700 sm:gap-8">
          {[
            { key: "description", label: "Description" },
            { key: "reviews", label: `Reviews (${reviewCount})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key)}
              className={`-mb-px border-b-2 pb-3 text-sm font-medium transition-colors ${tab === t.key
                ? "border-brand-600 text-brand-600 dark:text-brand-500"
                : "border-transparent text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        <div className="py-6">
          {tab === "description" ? (
            <p className="max-w-3xl break-words leading-relaxed text-slate-600 dark:text-slate-300">
              {product.description || "No description available."}
            </p>
          ) : (
            <Reviews
              productId={product.id}
              reviews={product.reviews}
              onChanged={refreshProduct}
            />
          )}
        </div>
      </div>

      <RelatedProducts category={product.category} currentId={product.id} />
    </div>
  );
}

export default ProductDetail;
