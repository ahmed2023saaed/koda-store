
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { removeWishlistItem } from "../services/wishlistService";

function useRemoveWishlistItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeWishlistItem,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export default useRemoveWishlistItem;
