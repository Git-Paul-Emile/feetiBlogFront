/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BLOG_API_BASE_URL?: string;
  /** Adresse publique canonique du Blog (SEO), ex. https://blog.feetistore.com */
  readonly VITE_SITE_URL?: string;
  readonly VITE_FEETISTORE_URL?: string;
  /** @deprecated remplacé par VITE_FEETISTORE_URL, conservé pour compatibilité. */
  readonly VITE_FEETITICKET_URL?: string;
  readonly VITE_FEETIPLAY_URL?: string;
  readonly VITE_FEETIACCESS_URL?: string;
  readonly VITE_NAFEETI_URL?: string;
  readonly VITE_FEETISTORE_API_URL?: string;
  /** Nom d'hôte de l'espace d'administration, ex. blog-admin.feeti.com */
  readonly VITE_BLOG_ADMIN_HOSTNAME?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
