

import { useQuery } from "@tanstack/react-query";
import { getWishlist } from "../services/wishlistService";

function useWishlist(userId) {
  return useQuery({
    queryKey: ["wishlist", userId],
    queryFn: getWishlist,
    enabled: Boolean(userId),
  });
}

export default useWishlist;

