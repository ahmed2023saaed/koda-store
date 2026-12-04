import { useMutation, useQueryClient } from "@tanstack/react-query";
import { cancelOrder } from "../services/orderService";

function useCancelOrder() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cancelOrder,
    onSuccess: (response, orderId) => {
      if (response?.order) {
        queryClient.setQueryData(["order", orderId], response);
      }

      queryClient.invalidateQueries({
        queryKey: ["order", orderId],
      });
    },
  });
}

export default useCancelOrder;