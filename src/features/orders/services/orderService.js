import api from "../../../config/api";

export const getOrder = (id) => {
  return api.get(`/orders/my/${id}`);
};

export const cancelOrder = (id) => {
  return api.patch(`/orders/my/${id}/cancel`);
};