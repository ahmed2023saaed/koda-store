
import api from "../../../config/api";

const toNumber = (value) => Number(value) || 0;

export const getCheckoutSummary = async () => {
  const cart = await api.get("/carts");
  const items = (cart?.items || []).map((item) => {
    const product = item.product && typeof item.product === "object" ? item.product : {};
    const price = toNumber(item.price ?? product.price);
    const quantity = toNumber(item.quantity ?? item.qty ?? 1);

    return {
      product: {
        _id: product._id ?? item.productId ?? item.product,
        name: item.name ?? product.name ?? "Product",
        image: item.image ?? product.image ?? product.images?.[0]?.url ?? product.images?.[0] ?? "",
      },
      quantity,
      lineTotal: price * quantity,
    };
  });

  const subtotal = toNumber(cart?.subtotal) || items.reduce((total, item) => total + item.lineTotal, 0);
  const discount = toNumber(cart?.discountAmount ?? cart?.discount);
  const shippingCost = subtotal >= 1000 ? 0 : 50;
  // const tax = subtotal * 0.14;
  const taxableAmount = Math.max(subtotal - discount, 0);
  const tax = taxableAmount * 0.14;

  return {
    items,
    subtotal,
    discount,
    shippingCost,
    taxRate: 0.14,
    tax,
    total: Math.max(subtotal + shippingCost + tax - discount, 0),
    currency: "EGP",
  };
};

export const placeCheckoutOrder = ({ shippingAddress, paymentMethod, notes }) =>
  api.post("/orders", {
    shippingAddress,
    paymentMethod,
    customerNote: notes,
  });
