// src/features/orders/pages/MyOrdersPage.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { ChevronRight, PackageOpen } from "lucide-react";
import { getMyOrders, shortId, money, fmtDate } from "../ordersApi.js";

const LIMIT = 10;

// Badge colors, same as the live site
const STATUS_STYLES = {
  pending:
    "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400",
  confirmed: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400",
  processing:
    "bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-400",
  shipped: "bg-cyan-100 dark:bg-cyan-900/30 text-cyan-700 dark:text-cyan-400",
  delivered:
    "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400",
  cancelled: "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400",
  returned:
    "bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400",
};

const statusStyle = (s) =>
  STATUS_STYLES[s === "canceled" ? "cancelled" : s] ||
  "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300";

// Is there another page after pageNum?
const hasMorePages = (res, pageNum) =>
  pageNum < res.totalPages ||
  (res.totalPages <= 1 && res.orders.length >= LIMIT);

function formatStatus(status = "") {
  const s = String(status).toLowerCase() === "canceled" ? "cancelled" : status;
  return String(s)
    .replace(/[_-]/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function MyOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);

  // First page
  const loadFirstPage = async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await getMyOrders(1, LIMIT);
      setOrders(res.orders);
      setPage(1);
      setHasMore(hasMorePages(res, 1));
    } catch {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFirstPage();
  }, []);

  // Next pages
  const loadMore = async () => {
    setLoadingMore(true);
    try {
      const next = page + 1;
      const res = await getMyOrders(next, LIMIT);
      const seen = new Set(orders.map((o) => o._id));
      const fresh = res.orders.filter((o) => !seen.has(o._id));

      setOrders([...orders, ...fresh]);
      setPage(next);
      setHasMore(fresh.length > 0 && hasMorePages(res, next));
    } catch {
      toast.error("Couldn't load more orders. Try again.");
    } finally {
      setLoadingMore(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-slate-800 dark:text-slate-200 mb-8">
        My Orders
      </h1>

      {/* Loading */}
      {loading && (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-brand-600 border-t-transparent" />
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-8 text-center dark:border-red-500/30 dark:bg-red-500/10">
          <p className="mb-4 text-red-700 dark:text-red-300">
            We couldn't load your orders.
          </p>
          <button
            type="button"
            onClick={loadFirstPage}
            className="rounded-lg bg-red-600 px-6 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Try again
          </button>
        </div>
      )}

      {/* Empty */}
      {!loading && !error && orders.length === 0 && (
        <div className="flex flex-col items-center rounded-xl border border-surface-border bg-white py-16 text-center dark:border-slate-700 dark:bg-surface-card">
          <PackageOpen size={44} className="mb-3 text-slate-400" />
          <p className="font-semibold text-slate-800 dark:text-slate-200">
            No orders yet
          </p>
          <p className="mb-5 mt-1 text-sm text-slate-500">
            Your orders will show up here after you check out.
          </p>
          <Link
            to="/shop"
            className="rounded-lg bg-brand-600 px-6 py-2 text-sm font-semibold text-white transition hover:opacity-90"
          >
            Browse the shop
          </Link>
        </div>
      )}

      {/* Orders list */}
      {!loading && !error && orders.length > 0 && (
        <>
          <div className="space-y-4">
            {orders.map((order) => {
              const status = String(order.status || "").toLowerCase();
              const total = order.totalPrice ?? order.total ?? 0;

              return (
                <Link
                  key={order._id}
                  to={`/orders/${order._id}`}
                  className="block bg-white dark:bg-surface-card rounded-xl border border-surface-border dark:border-slate-700 p-5 hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-sm font-semibold text-slate-800 dark:text-slate-200">
                          #{shortId(order._id)}
                        </span>
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${statusStyle(
                            status
                          )}`}
                        >
                          {formatStatus(status)}
                        </span>
                      </div>

                      <p className="text-sm text-slate-500">
                        {fmtDate(order.createdAt)}
                      </p>
                      <p className="text-sm text-slate-400">
                        {order.items?.length ?? 0} item(s)
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-lg font-bold text-brand-600">
                        {money(total)}
                      </span>
                      <ChevronRight className="w-5 h-5 text-slate-400" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>

          {/* Load more */}
          {hasMore && (
            <div className="text-center mt-6">
              <button
                type="button"
                onClick={loadMore}
                disabled={loadingMore}
                className="inline-flex items-center justify-center font-medium rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600 px-4 py-2 text-sm"
              >
                {loadingMore ? "Loading..." : "Load More"}
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default MyOrdersPage;
