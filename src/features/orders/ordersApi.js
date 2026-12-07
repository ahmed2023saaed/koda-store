// src/features/orders/ordersApi.js
import api from "../../config/api.js"; 

export const getMyOrders = async (page = 1, limit = 10) => {
  const res = await api.get("/orders/my", { params: { page, limit } });
  console.log("MY ORDERS RESPONSE:", res);

  const list = [res?.orders, res?.data?.orders, res?.data, res].find(Array.isArray) || [];
  console.table(
    list.map((o) => ({
      id: String(o._id).slice(-8),
      status: o.status,
      total: o.totalPrice,
      items: o.items?.length,
      date: o.createdAt,
    }))
  );

  return {
    orders: list,
    total: res?.total ?? res?.data?.total ?? list.length,
    totalPages: res?.totalPages ?? res?.data?.totalPages ?? 1,
    currentPage: res?.currentPage ?? res?.data?.currentPage ?? page,
  };
};

export const getMyOrder = async (id) => {
  const res = await api.get(`/orders/my/${id}`);
  return res.order ?? res.data ?? res;
};

export const cancelMyOrder = (id) => api.patch(`/orders/my/${id}/cancel`);

export const shortId = (id = "") => String(id).slice(-8).toUpperCase();

export const canCancel = (status) =>
  ["pending", "processing", "confirmed"].includes(String(status).toLowerCase());

// يوحّد شكل الـ item سواء المنتج populated أو لأ
export function normalizeItem(item = {}) {
  const p = typeof item.product === "object" && item.product ? item.product : {};
  const img =
    item.image ||
    item.images?.[0]?.url ||
    item.images?.[0] ||
    p.images?.[0]?.url ||
    p.images?.[0] ||
    p.image ||
    "";
  return {
    id: item._id || p._id || item.product,
    productId: p._id || (typeof item.product === "string" ? item.product : undefined),
    name: item.name || item.title || p.name || p.title || "Product",
    image: typeof img === "string" ? img : img?.url || "",
    price: Number(item.price ?? p.price ?? 0),
    quantity: Number(item.quantity ?? item.qty ?? 1),
  };
}

export const money = (n) =>
 `EGP ${(Number(n) || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })}`;

export const fmtDate = (d) =>
  d ? new Date(d).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }) : "—";

export const badgeClass = (s = "") =>
  ({
    pending: "bg-amber-100 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300",
    confirmed: "bg-sky-100 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300",
    processing: "bg-blue-100 text-blue-700 dark:bg-blue-400/15 dark:text-blue-300",
    shipped: "bg-teal-100 text-teal-700 dark:bg-teal-400/15 dark:text-teal-300",
    delivered: "bg-green-100 text-green-700 dark:bg-green-400/15 dark:text-green-300",
    paid: "bg-green-100 text-green-700 dark:bg-green-400/15 dark:text-green-300",
    cancelled: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
    failed: "bg-red-100 text-red-700 dark:bg-red-400/15 dark:text-red-300",
  }[String(s).toLowerCase()] || "bg-gray-100 text-gray-700 dark:bg-white/10 dark:text-gray-300");
  