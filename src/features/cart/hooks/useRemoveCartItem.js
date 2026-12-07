

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeCartItem } from "../services/cartService";
import { calculateCartTotals } from "../utils/cartUtils";
import cartStore from "../../../store/cartStore";

function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCartItem,

    onMutate: async (productId) => {
      await queryClient.cancelQueries({ queryKey: ["cart"] });

      const previousCart = queryClient.getQueryData(["cart"]);

      queryClient.setQueryData(["cart"], (oldCart) => {
        if (!oldCart) return oldCart;

        const updatedItems = oldCart.items.filter(
          (item) => item.product !== productId
        );

        const updatedCart = calculateCartTotals(oldCart, updatedItems);

        // Synchronize the optimistic cart with Zustand
        cartStore.getState().setCart(updatedCart);

        return updatedCart;
      });

      return { previousCart };
    },

    onError: (_error, _productId, context) => {
      if (context?.previousCart) {
        queryClient.setQueryData(["cart"], context.previousCart);

        // Restore Zustand if the API request fails
        cartStore.getState().setCart(context.previousCart);
      }
    },

    onSuccess: (data) => {
      const updatedCart = queryClient.setQueryData(["cart"], (oldCart) => {
        if (!oldCart) return data;

        const mergedCart = {
          ...oldCart,
          ...data,
          coupon: Object.prototype.hasOwnProperty.call(data, "coupon")
            ? data.coupon
            : oldCart.coupon,
        };

        return data.items
          ? calculateCartTotals(mergedCart, data.items)
          : mergedCart;
      });

      // Synchronize the confirmed cart with Zustand
      if (updatedCart) {
        cartStore.getState().setCart(updatedCart);
      }
    },
  });
}

export default useRemoveCartItem;



