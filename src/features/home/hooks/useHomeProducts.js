import { useQuery } from "@tanstack/react-query";
import api from "../../../config/api";

export default function useHomeProducts() {
  return useQuery({
    queryKey: ["home-products"],
    queryFn: () => api.get("/products", { params: { page: 1, limit: 50 } }),
    select: (res) => res?.products ?? [],
  });
}