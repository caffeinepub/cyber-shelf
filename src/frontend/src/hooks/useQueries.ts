import { useQuery } from "@tanstack/react-query";
import type { Product } from "../context/CartContext";
import { useActor } from "./useActor";

export function useAllProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      const result = await actor.getAllProducts();
      return result as Product[];
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: bigint) {
  const { actor, isFetching } = useActor();
  return useQuery<Product>({
    queryKey: ["product", id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not available");
      const result = await actor.getProduct(id);
      return result as Product;
    },
    enabled: !!actor && !isFetching,
  });
}
