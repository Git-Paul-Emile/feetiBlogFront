import { AppLink } from "./AppLink";

/** Logo officiel Fééti, identique à celui de Fééti Store (public/brand). */
const logoSources = {
  dark: "/brand/feeti-logo.png",
  light: "/brand/feeti-logo-blanc.png",
} as const;

type LogoProps = {
  /** « light » : version blanche pour les fonds sombres (footer). */
  tone?: keyof typeof logoSources;
};

export function Logo({ tone = "dark" }: LogoProps) {
  return (
    <AppLink href="/" className="logo" aria-label="Fééti, accueil">
      <img src={logoSources[tone]} alt="Fééti" width={128} height={36} />
    </AppLink>
  );
}
