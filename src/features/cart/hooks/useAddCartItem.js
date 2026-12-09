
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addCartItem, getCart } from "../services/cartService";
import cartStore from "../../../store/cartStore";

function useAddCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCartItem,

    onSuccess: async () => {
      try {
        // Get the latest cart from the backend
        const cart = await getCart();

        // Update React Query's cache
        queryClient.setQueryData(["cart"], cart);

        // Update Zustand's store
        cartStore.getState().setCart(cart);
      } catch (error) {
        // Refresh the cart query if the direct refresh fails
        await queryClient.invalidateQueries({ queryKey: ["cart"] });
      }
    },
  });
}

export default useAddCartItem;

