/** Catégorie d'événement exposée par GET /api/categories de Fééti Store. */
export type StoreCategory = {
  id: string;
  name: string;
  slug: string;
  icon: string | null;
};

/** Sous-ensemble des champs d'un événement renvoyés par GET /api/events de Fééti Store. */
export type StoreEvent = {
  id: string;
  title: string;
  date: string;
  time: string | null;
  location: string;
  image: string | null;
  price: number;
  currency: string | null;
  category: string;
  promotionType: string | null;
  promotionStatus: string | null;
  promotionStartDate: string | null;
  promotionEndDate: string | null;
};

export const contactReasons = [
  { value: "ticketing", label: "Vendre des billets sur Fééti" },
  { value: "partnership", label: "Devenir partenaire" },
  { value: "advertising", label: "Annonceur / publicité" },
  { value: "press", label: "Presse & médias" },
  { value: "support", label: "Besoin d’aide" },
  { value: "other", label: "Autre" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["value"];

export type StoreCountry = { code: string; name: string };
