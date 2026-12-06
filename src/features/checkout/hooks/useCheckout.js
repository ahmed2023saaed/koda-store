
import { useCallback, useEffect, useState } from "react";
import { getCheckoutSummary, placeCheckoutOrder } from "../services/checkoutService";

export default function useCheckout() {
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

  useEffect(() => { refreshSummary(); }, [refreshSummary]);

  const submitOrder = async (payload) => {
    setSubmitting(true);
    setError("");
    try {
      return await placeCheckoutOrder(payload);
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setSubmitting(false);
    }
  };

  return { summary, loading, submitting, error, setError, submitOrder, refreshSummary };
}
