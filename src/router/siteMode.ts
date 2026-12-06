/**
 * Séparation espace public / espace d'administration (FEETI-SPEC-DNS-001, R2/R3, EX-02/EX-04).
 *
 * - blog.feeti.[tld]       → lecture publique : aucune route ni lien d'administration.
 * - blog-admin.feeti.[tld] → administration éditoriale.
 *
 * Ce découpage est une séparation d'interface : la sécurité réelle reste assurée côté serveur
 * (session administrateur vérifiée par requireBlogAdmin et contrôle d'origine sur les mutations).
 */
const configuredAdminHostname = import.meta.env.VITE_BLOG_ADMIN_HOSTNAME?.trim().toLowerCase();

function detectAdminSite(): boolean {
  const hostname = window.location.hostname.toLowerCase();
  if (configuredAdminHostname) return hostname === configuredAdminHostname;
  if (hostname.startsWith("blog-admin.")) return true;
  // En développement local, les deux espaces restent accessibles sur localhost.
  return import.meta.env.DEV;
}

export const isAdminSite = detectAdminSite();

export const adminPaths = ["/connexion", "/inscription", "/verifier-email", "/admin/articles"];

export function isAdminPath(path: string): boolean {
  return adminPaths.includes(path) || path.startsWith("/admin/");
}
