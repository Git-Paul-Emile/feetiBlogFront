import { feetiPlatforms, isExternalUrl, storePages } from "../../platformLinks";
import { AppLink } from "../ui/AppLink";
import { Logo } from "../ui/Logo";
import { Newsletter } from "./Newsletter";

export function Footer() {
  return (
    <>
      <Newsletter />
      <footer>
        <div className="footer-top">
          <div>
            <Logo tone="light" />
            <p>
              La plateforme qui fait grandir
              <br />
              vos événements.
            </p>
          </div>
          <div className="footer-links">
            <div>
              <b>Produits</b>
              {feetiPlatforms.map((platform) =>
                isExternalUrl(platform.href) ? (
                  <a key={platform.slug} href={platform.href}>
                    {platform.name}
                  </a>
                ) : (
                  <AppLink key={platform.slug} href={platform.href}>
                    {platform.name}
                  </AppLink>
                ),
              )}
            </div>
            <div>
              <b>Ressources</b>
              <AppLink href="/tutoriels">Tutoriels vidéo</AppLink>
              <AppLink href="/blog">Blog</AppLink>
              <AppLink href="/contact">Nous contacter</AppLink>
            </div>
            <div>
              <b>Informations</b>
              <a href={storePages.faq}>FAQ</a>
              <AppLink href="/brand-presse">Brand & Presse</AppLink>
              <a href={storePages.legalNotice}>Mentions légales</a>
              <a href={storePages.terms}>CGU</a>
              <a href={storePages.privacy}>Politique de confidentialité</a>
              <a href={storePages.refund}>Politique de remboursement</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Fééti, propulsé par Eroiste, Tous droits réservés.</span>
        </div>
      </footer>
    </>
  );
}
