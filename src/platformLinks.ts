/**
 * Liens vers les plateformes de l'écosystème Fééti.
 * Chaque URL est configurable par variable d'environnement (Vercel) ; les valeurs par défaut
 * correspondent aux domaines de production actuels.
 */
function readUrl(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim();
  return (trimmed || fallback).replace(/\/+$/, "");
}

const storeUrl = readUrl(
  import.meta.env.VITE_FEETISTORE_URL ?? import.meta.env.VITE_FEETITICKET_URL,
  "https://www.feetistore.com",
);

export const platformLinks = {
  store: storeUrl,
  play: readUrl(import.meta.env.VITE_FEETIPLAY_URL, "https://www.feetiplay.com"),
  // Fééti Access et Na Fééti n'ont pas encore de sous-domaine dédié (cf. FEETI-SPEC-DNS-001) :
  // on pointe vers la page produit du blog et vers l'espace fidélité de Fééti Store en attendant.
  access: readUrl(import.meta.env.VITE_FEETIACCESS_URL, "/produits/acces"),
  naFeeti: readUrl(import.meta.env.VITE_NAFEETI_URL, `${storeUrl}/feeti-na-feeti`),
  /** API publique de Fééti Store (newsletter, contact, catégories, événements). */
  storeApi: readUrl(import.meta.env.VITE_FEETISTORE_API_URL, "https://back-feeti-tbbh.onrender.com"),
};

/** Pages d'information hébergées sur Fééti Store. */
export const storePages = {
  faq: `${storeUrl}/legal/faq`,
  legalNotice: `${storeUrl}/legal/notice`,
  terms: `${storeUrl}/legal/terms`,
  privacy: `${storeUrl}/legal/privacy`,
  refund: `${storeUrl}/legal/refund`,
  events: (category?: string) =>
    category ? `${storeUrl}/events?category=${encodeURIComponent(category)}` : `${storeUrl}/events`,
  event: (id: string) => `${storeUrl}/events/${encodeURIComponent(id)}`,
};

/** Les quatre produits de la suite, dans l'ordre d'affichage. */
export const feetiPlatforms = [
  { slug: "tickets", name: "Fééti Store", href: platformLinks.store },
  { slug: "play", name: "Fééti Play", href: platformLinks.play },
  { slug: "acces", name: "Fééti Access", href: platformLinks.access },
  { slug: "na-feeti", name: "Fééti Na Fééti", href: platformLinks.naFeeti },
] as const;

export function platformUrlForProduct(slug: string): string {
  return feetiPlatforms.find((platform) => platform.slug === slug)?.href ?? platformLinks.store;
}

export function isExternalUrl(href: string): boolean {
  return /^https?:\/\//.test(href);
}
