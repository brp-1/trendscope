import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useActor } from "./useActor";

export function usePopularTopics() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["popularTopics"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPopularTopics();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavedComparisons() {
  const { actor, isFetching } = useActor();
  return useQuery({
    queryKey: ["savedComparisons"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllComparisons();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveComparison() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      topic1,
      topic2,
    }: { topic1: string; topic2: string }) => {
      if (!actor) throw new Error("No actor");
      return actor.addComparison({ topic1, topic2 });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedComparisons"] });
    },
  });
}

// ---- Shopping Hooks ----

export interface SavedProduct {
  id: string;
  name: string;
  platform: string;
  price: string;
  rating: number;
  imageUrl: string;
  productUrl: string;
  savedAt: bigint;
}

export interface SaveProductParams {
  id: string;
  name: string;
  platform: string;
  price: string;
  rating: number;
  imageUrl: string;
  productUrl: string;
}

export function useProductSuggestions() {
  const { actor, isFetching } = useActor();
  return useQuery<string[]>({
    queryKey: ["productSuggestions"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (actor as any).getProductSuggestions();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSavedProducts() {
  const { actor, isFetching } = useActor();
  return useQuery<SavedProduct[]>({
    queryKey: ["savedProducts"],
    queryFn: async () => {
      if (!actor) return [];
      try {
        return await (actor as any).getSavedProducts();
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSaveProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: SaveProductParams) => {
      if (!actor) throw new Error("No actor");
      return (actor as any).saveProduct(params);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedProducts"] });
    },
  });
}

export function useRemoveProduct() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      if (!actor) throw new Error("No actor");
      return (actor as any).removeProduct(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedProducts"] });
    },
  });
}
