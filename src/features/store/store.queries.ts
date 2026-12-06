import { useMutation, useQuery } from "@tanstack/react-query";
import { storeApi } from "./store.api";
import type { StoreEvent } from "./store.types";

const staleTime = 5 * 60 * 1000;

export const storeQueryKeys = {
  categories: ["store", "categories"] as const,
  countries: ["store", "countries"] as const,
  events: ["store", "events"] as const,
};

export function useStoreCategories() {
  return useQuery({ queryKey: storeQueryKeys.categories, queryFn: storeApi.categories, staleTime });
}

export function useStoreCountries() {
  return useQuery({ queryKey: storeQueryKeys.countries, queryFn: storeApi.countries, staleTime });
}

/** Même règle que Fééti Store (isEventPromotionActive) : pack actif et dans sa période. */
export function isPromotionActive(event: StoreEvent, now: Date): boolean {
  if (!event.promotionType || event.promotionStatus !== "active") return false;
  if (event.promotionStartDate && new Date(event.promotionStartDate) > now) return false;
  if (event.promotionEndDate && new Date(event.promotionEndDate) < now) return false;
  return true;
}

/** Événements « à la une » : pack promotionnel actif, ordre de l'API conservé (tri par pack). */
export function useFeaturedEvents(limit = 8) {
  return useQuery({
    queryKey: storeQueryKeys.events,
    queryFn: storeApi.events,
    staleTime,
    select: (events) => {
      const now = new Date();
      return events.filter((event) => isPromotionActive(event, now)).slice(0, limit);
    },
  });
}

export function useNewsletterSubscription() {
  return useMutation({ mutationFn: storeApi.subscribeNewsletter });
}

export function useContactRequest() {
  return useMutation({ mutationFn: storeApi.sendContactRequest });
}
