
import api from "../../../config/api";

// Get the current user's wishlist
export const getWishlist = () => {
  return api.get("/wishlists/my");
};

// Add a product to the wishlist
export const addWishlistItem = (productId) => {
  return api.post(`/wishlists/add/${productId}`);
};

// Remove a product from the wishlist
export const removeWishlistItem = (productId) => {
  return api.delete(`/wishlists/remove/${productId}`);
};
