import { create } from "zustand";
import { persist } from "zustand/middleware";

const cartStore = create(
  persist(
    (set, get) => ({
      items: [],
      coupon: null,
      shippingAddress: null,

      getItemCount: () =>
        get().items.reduce((sum, i) => sum + i.quantity, 0),

      getSubtotal: () =>
        get().items.reduce((sum, i) => sum + i.price * i.quantity, 0),

      getDiscount: () => {
        const subtotal = get().getSubtotal();
        const c = get().coupon;
        if (!c) return 0;
        if (c.discountAmount) return Math.min(c.discountAmount, subtotal);
        if (c.discountPercent) return (subtotal * c.discountPercent) / 100;
        return 0;
      },

      getTotal: () => {
        const subtotal = get().getSubtotal();
        const discount = get().getDiscount();
        const shipping = subtotal > 0 ? 50 : 0;
        return Math.max(subtotal - discount, 0) + shipping;
      },
      
      setCart: (cart) =>
        set({
          items: cart?.items ?? [],
          coupon: cart?.coupon ?? null,
        }),

      addToCart: (product, qty = 1) =>
        set((state) => {
          const existing = state.items.find((i) => i._id === product._id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i._id === product._id
                  ? { ...i, quantity: Math.min(i.quantity + qty, i.stock || 99) }
                  : i
              ),
            };
          }
          return {
            items: [
              ...state.items,
              {
                _id: product._id,
                name: product.name,
                price: product.price,
                image: product.image || product.images?.[0],
                quantity: qty,
                stock: product.stock || 99,
              },
            ],
          };
        }),

      updateQuantity: (id, qty) =>
        set((state) => ({
          items: state.items.map((i) =>
            i._id === id
              ? { ...i, quantity: Math.max(1, Math.min(qty, i.stock || 99)) }
              : i
          ),
        })),

      removeFromCart: (id) =>
        set((state) => ({ items: state.items.filter((i) => i._id !== id) })),

      applyCoupon: (coupon) => set({ coupon }),
      removeCoupon: () => set({ coupon: null }),
      setShippingAddress: (address) => set({ shippingAddress: address }),
      clearCart: () => set({ items: [], coupon: null, shippingAddress: null }),
    }),
    {
      name: "cart-storage",
      partialize: (state) => ({
        items: state.items,
        coupon: state.coupon,
        shippingAddress: state.shippingAddress,
      }),
    }
  )
);

export default cartStore;