
import { useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";

import useCart from "../hooks/useCart";
import { useAuthStore, useCartStore } from "../../../store";

export default function CartSync({ authReady }) {
  const queryClient = useQueryClient();
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const cartQuery = useCart(authReady && isAuthenticated);

  useEffect(() => {
    if (!authReady) return;

    if (!isAuthenticated) {
      // Clear the previous user's locally saved cart.
      useCartStore.getState().clearCart();

      // Remove the previous user's cached backend cart.
      queryClient.removeQueries({ queryKey: ["cart"] });

      return;
    }

    if (!cartQuery.data?.items) return;

    const synchronizedItems = cartQuery.data.items.map((item) => ({
      _id: item.product,
      name: item.name,
      image: item.image,
      price: item.price,
      quantity: item.quantity,
    }));

    useCartStore.setState({ items: synchronizedItems });
  }, [authReady, isAuthenticated, cartQuery.data, queryClient]);

  return null;
}



