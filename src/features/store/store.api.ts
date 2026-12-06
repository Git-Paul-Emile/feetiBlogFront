import { ApiError } from "../../api/ApiError";
import { platformLinks } from "../../platformLinks";
import type { ContactRequest } from "../contact/contact.schemas";
import type { StoreCategory, StoreCountry, StoreEvent } from "./store.types";

/** Enveloppe de réponse de l'API Fééti Store : { status, message, data }. */
type StoreEnvelope<Data> = { status: string; message: string; data: Data };

function isEnvelope<Data>(value: unknown): value is StoreEnvelope<Data> {
  return typeof value === "object" && value !== null && "status" in value && "data" in value;
}

function messageOf(value: unknown): string | undefined {
  if (typeof value !== "object" || value === null || !("message" in value)) return undefined;
  return typeof value.message === "string" ? value.message : undefined;
}

async function storeRequest<Data>(path: string, init: RequestInit = {}): Promise<Data> {
  let response: Response;
  try {
    response = await fetch(`${platformLinks.storeApi}${path}`, {
      ...init,
      headers: { ...(init.body ? { "Content-Type": "application/json" } : {}), ...init.headers },
    });
  } catch {
    throw new ApiError("Impossible de joindre Fééti Store.", 0);
  }

  const payload: unknown = await response.json().catch(() => undefined);
  if (!response.ok) {
    throw new ApiError(messageOf(payload) ?? "Une erreur est survenue.", response.status);
  }
  if (!isEnvelope<Data>(payload)) {
    throw new ApiError("La réponse de Fééti Store est invalide.", response.status);
  }
  return payload.data;
}

export const storeApi = {
  categories: () => storeRequest<StoreCategory[]>("/api/categories"),
  countries: () => storeRequest<StoreCountry[]>("/api/countries"),
  events: () => storeRequest<StoreEvent[]>("/api/events"),
  subscribeNewsletter: (email: string) =>
    storeRequest<null>("/api/newsletter/subscribe", {
      method: "POST",
      body: JSON.stringify({ email }),
    }),
  sendContactRequest: (request: ContactRequest) =>
    storeRequest<null>("/api/contact", { method: "POST", body: JSON.stringify(request) }),
};
