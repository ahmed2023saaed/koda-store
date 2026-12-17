
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addWishlistItem } from "../services/wishlistService";

function useAddWishlistItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addWishlistItem,

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["wishlist"] });
    },
  });
}

export default useAddWishlistItem;
