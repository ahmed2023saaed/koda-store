import { useQuery } from "@tanstack/react-query";
import { getOrder } from "../services/orderService";

function useOrder(id) {
  return useQuery({
    queryKey: ["order", id],
    queryFn: () => getOrder(id),
    enabled: !!id,
  });
}

export default useOrder;