
// import api from '../../../services/api'

// // Get the current user's cart
// export const getCart = async () => {
//   const response = await api.get('/carts')
//   return response.data
// }

// // Update the quantity of a cart item
// export const updateCartItem = async ({ productId, quantity }) => {
//   const response = await api.patch('/carts/items', {
//     productId,
//     quantity,
//   })

//   return response.data
// }

// // Remove a product from the cart
// export const removeCartItem = async (productId) => {
//   const response = await api.delete(`/carts/items/${productId}`)
//   return response.data
// }

// // Apply a coupon
// export const applyCoupon = async (code) => {
//   const response = await api.post('/carts/coupon', {
//     code,
//   })

//   return response.data
// }

// // Remove the applied coupon
// export const removeCoupon = async () => {
//   const response = await api.delete('/carts/coupon')
//   return response.data
// }

import api from "../../../config/api";

// Get the current user's cart
export const getCart = () => {
  return api.get("/carts");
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
