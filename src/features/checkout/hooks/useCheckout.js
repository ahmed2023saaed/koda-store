


import { useCallback, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import {
  getCheckoutSummary,
  placeCheckoutOrder,
} from "../service/checkoutService";

import cartStore from "../../../store/cartStore";

export default function useCheckout() {
  const queryClient = useQueryClient();

  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const refreshSummary = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const data = await getCheckoutSummary();
      setSummary(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSummary();
  }, [refreshSummary]);

  const submitOrder = async (payload) => {
    setSubmitting(true);
    setError("");

    try {
      const result = await placeCheckoutOrder(payload);

      // Clear the TanStack Query cart cache
      queryClient.setQueryData(["cart"], (currentCart) => ({
        ...currentCart,
        items: [],
        subtotal: 0,
        discountAmount: 0,
        coupon: null,
      }));

      // Clear the Zustand cart store
      cartStore.getState().clearCart();

      return result;
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return {
    summary,
    loading,
    submitting,
    error,
    setError,
    submitOrder,
    refreshSummary,
  };
}
