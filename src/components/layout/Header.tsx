import { useState } from "react";
import { AppLink } from "../ui/AppLink";
import { Logo } from "../ui/Logo";
import { useAdminLogout, useAdminSession } from "../../features/auth/auth.queries";
import { navigate } from "../../router/navigate";
import { isAdminSite } from "../../router/siteMode";

export function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="site-header">
      <Logo />
      <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label="Ouvrir le menu">
        Menu
      </button>
      <nav className={open ? "nav-open" : ""}>
        <a href="/#produits" onClick={close}>
          Produits
        </a>
        <AppLink href="/tutoriels" onClick={close}>
          Tutoriels
        </AppLink>
        <AppLink href="/blog" onClick={close}>
          Blog
        </AppLink>
        {isAdminSite ? <AdminNav onNavigate={close} /> : null}
      </nav>
      <AppLink className="button button-dark header-cta" href="/contact">
        Parler à l’équipe <span>↗</span>
      </AppLink>
    </header>
  );
}

/** Liens d'administration : rendus uniquement sur le sous-domaine d'administration. */
function AdminNav({ onNavigate }: { onNavigate: () => void }) {
  const sessionQuery = useAdminSession();
  const logoutMutation = useAdminLogout();
  const admin = sessionQuery.data?.admin;
  if (!admin) {
    return (
      <AppLink href="/connexion" onClick={onNavigate}>
        Connexion
      </AppLink>
    );
  }
  return (
    <>
      <AppLink href="/admin/articles" onClick={onNavigate}>
        Gérer le blog
      </AppLink>
      <button
        type="button"
        onClick={() => {
          logoutMutation.mutate(undefined, { onSuccess: () => navigate("/connexion") });
          onNavigate();
        }}
      >
        Se déconnecter
      </button>
    </>
  );
}
