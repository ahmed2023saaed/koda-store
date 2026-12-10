import { create } from "zustand";
import { persist } from "zustand/middleware";

const useWishlistStore = create(
  persist(
    (set, get) => ({
      products: [],

      isWishlisted: (productId) =>
        get().products.some((product) => product._id === productId),

      toggleWishlist: (product) =>
        set((state) => {
          const exists = state.products.some((item) => item._id === product._id);
          return {
            products: exists
              ? state.products.filter((item) => item._id !== product._id)
              : [...state.products, product],
          };
        }),
    }),
    {
      name: "wishlist-storage",
      partialize: (state) => ({ products: state.products }),
    },
  ),
);

export default useWishlistStore;
