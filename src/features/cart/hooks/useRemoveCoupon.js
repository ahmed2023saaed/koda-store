

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeCoupon, getCart } from "../services/cartService";
import cartStore from "../../../store/cartStore";

function useRemoveCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCoupon,

    onSuccess: async () => {
      // Retrieve the latest cart without the coupon
      const updatedCart = await getCart();

      // Update React Query
      queryClient.setQueryData(["cart"], updatedCart);

      // Update Zustand
      cartStore.getState().setCart(updatedCart);
    },
  });
}

export default useRemoveCoupon;

