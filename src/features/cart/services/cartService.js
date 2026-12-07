

import api from "../../../config/api";

// Get the current user's cart
export const getCart = () => {
  return api.get("/carts");
};

// Add an item to the cart
export const addCartItem = ({ productId, quantity }) => {
  return api.post("/carts/items", {
    productId,
    quantity,
  });
};

// Update the quantity of a cart item
export const updateCartItem = ({ productId, quantity }) => {
  return api.patch("/carts/items", {
    productId,
    quantity,
  });
};

// Remove a product from the cart
export const removeCartItem = (productId) => {
  return api.delete(`/carts/items/${productId}`);
};

// Apply a coupon
export const applyCoupon = (code) => {
  return api.post("/carts/coupon", {
    code,
  });
};

// Remove the applied coupon
export const removeCoupon = () => {
  return api.delete("/carts/coupon");
};
