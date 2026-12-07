
// import { useMutation, useQueryClient } from '@tanstack/react-query'
// import { applyCoupon } from '../services/cartService'

// function useApplyCoupon() {
//     const queryClient = useQueryClient()

//     return useMutation({
//         mutationFn: applyCoupon,

//         onSuccess: () => {
//             return queryClient.invalidateQueries({ queryKey: ['cart'] })
//         },
//     })
// }

// export default useApplyCoupon

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applyCoupon, getCart } from "../services/cartService";
import cartStore from "../../../store/cartStore";

function useApplyCoupon() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: applyCoupon,

    onSuccess: async () => {
      // Retrieve the latest cart, including the applied coupon
      const updatedCart = await getCart();

      // Update React Query
      queryClient.setQueryData(["cart"], updatedCart);

      // Update Zustand
      cartStore.getState().setCart(updatedCart);
    },
  });
}

export default useApplyCoupon;

