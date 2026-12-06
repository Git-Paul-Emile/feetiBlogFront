import { useRef } from "react";
import { storePages } from "../../../platformLinks";
import { useStoreCategories } from "../../store/store.queries";
import { FeaturedEvents } from "./FeaturedEvents";

const assetPath = "/assets/trustbar";

/** Icône du bandeau pour chaque slug de catégorie de Fééti Store. */
const iconBySlug: Record<string, string> = {
  musique: "597a7.svg",
  concert: "dd415.svg",
  festival: "597a7.svg",
  jazz: "597a7.svg",
  theatre: "ca5e8.svg",
  "art-culture": "ca5e8.svg",
  danse: "850c0.svg",
  cinema: "64ab6.svg",
  sport: "12761.svg",
  competition: "12761.svg",
  conference: "b22ed.svg",
  formation: "a5ede.svg",
  forum: "af92e.svg",
  tech: "d7aea.svg",
  gastronomie: "5f64a.svg",
  humour: "ca5e8.svg",
  soiree: "850c0.svg",
};
const defaultIcon = "ca5e8.svg";

/** Catégories initiales de Fééti Store, affichées si l'API est momentanément injoignable. */
const fallbackCategories = [
  { name: "Musique", slug: "musique" },
  { name: "Concert", slug: "concert" },
  { name: "Festival", slug: "festival" },
  { name: "Théâtre", slug: "theatre" },
  { name: "Art & Culture", slug: "art-culture" },
  { name: "Danse", slug: "danse" },
  { name: "Cinéma", slug: "cinema" },
  { name: "Sport", slug: "sport" },
  { name: "Conférence", slug: "conference" },
  { name: "Formation", slug: "formation" },
  { name: "Forum", slug: "forum" },
  { name: "Tech", slug: "tech" },
  { name: "Gastronomie", slug: "gastronomie" },
  { name: "Humour", slug: "humour" },
  { name: "Soirée", slug: "soiree" },
];

export function TrustBar() {
  const rail = useRef<HTMLDivElement>(null);
  const categoriesQuery = useStoreCategories();
  const categories =
    categoriesQuery.data && categoriesQuery.data.length > 0
      ? categoriesQuery.data.filter((category) => category.slug !== "autre")
      : fallbackCategories;

  const scroll = (direction: -1 | 1) => {
    rail.current?.scrollBy({ left: direction * 460, behavior: "smooth" });
  };

  return (
    <>
    <section className="trust-bar category-scroller" aria-label="Catégories d’événements">
      <style>{`
        @font-face {
          font-family: "Nunito:Regular";
          src: url("https://static.figma.com/font/Nunito_wght__1") format("woff2");
          font-style: normal;
          font-weight: 400;
        }
        @font-face {
          font-family: "Urbanist:SemiBold";
          src: url("https://static.figma.com/font/Urbanist_wght__2") format("woff2");
          font-style: normal;
          font-weight: 600;
        }
        .trust-bar.category-scroller {
          position: relative;
          justify-content: flex-start;
          gap: 13px;
          min-height: 89px;
          padding: 17px 0;
          overflow: hidden;
          background: #f7f7f2;
          border-color: #dfe1e4;
          text-transform: none;
          letter-spacing: 0;
        }
        .category-scroller .category-arrow {
          width: 55px;
          height: 55px;
          min-width: 55px;
          padding: 0;
          border: 0;
          border-radius: 16px;
          background: transparent;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: transform .2s ease;
          z-index: 2;
        }
        .category-scroller .category-arrow:hover {
          transform: scale(.94);
        }
        .category-scroller .category-arrow:first-of-type {
          margin-left: 0;
          transform: rotate(180deg);
        }
        .category-scroller .category-arrow:first-of-type:hover {
          transform: rotate(180deg) scale(.94);
        }
        .category-scroller .category-arrow:last-of-type {
          position: absolute;
          right: 0;
          top: 17px;
          box-shadow: 0 0 24px 20px #f7f7f2;
        }
        .category-scroller .category-arrow:last-of-type:hover {
          transform: scale(.94);
        }
        .category-scroller .category-arrow img {
          display: block;
        }
        .category-scroller .category-rail {
          flex: 1;
          min-width: 0;
          display: flex;
          align-items: center;
          gap: 12px;
          overflow-x: auto;
          overscroll-behavior-inline: contain;
          scroll-behavior: smooth;
          scroll-snap-type: x proximity;
          scrollbar-width: none;
          padding-right: 76px;
        }
        .category-scroller .category-rail::-webkit-scrollbar {
          display: none;
        }
        .category-scroller .category-chip {
          flex: 0 0 auto;
          min-height: 48px;
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 12px 20px;
          border: .3px solid #dfe1e4;
          border-radius: 100px;
          background: #fff;
          color: #000441;
          cursor: pointer;
          scroll-snap-align: start;
          font-family: "Urbanist:SemiBold", "Manrope", sans-serif;
          font-size: 14px;
          font-weight: 600;
          line-height: normal;
          white-space: nowrap;
          transition: background-color .2s ease, transform .2s ease;
        }
        .category-scroller .category-chip[data-featured="true"] {
          background: #16bda0;
          border-color: #16bda0;
        }
        .category-scroller .category-chip:hover {
          background: #16bda0;
          border-color: #16bda0;
          transform: translateY(-2px);
        }
        .category-scroller .category-chip img {
          display: block;
          flex: 0 0 auto;
        }
        @media (max-width: 900px) {
          .trust-bar.category-scroller {
            flex-wrap: nowrap;
            gap: 8px;
            padding: 14px 0;
          }
          .category-scroller .category-arrow {
            width: 48px;
            height: 48px;
            min-width: 48px;
            overflow: hidden;
          }
          .category-scroller .category-arrow:first-of-type {
            display: none;
          }
          .category-scroller .category-arrow:last-of-type {
            top: 14px;
          }
          .category-scroller .category-rail {
            padding-left: 14px;
          }
          .category-scroller .category-chip {
            min-height: 46px;
            padding: 11px 17px;
          }
        }
      `}</style>

      <button
        className="category-arrow"
        type="button"
        aria-label="Faire défiler vers la gauche"
        onClick={() => scroll(-1)}
      >
        <img src={`${assetPath}/ef8e2.svg`} alt="" />
      </button>

      <div className="category-rail" ref={rail}>
        {categories.map((category) => (
          <a className="category-chip" href={storePages.events(category.name)} key={category.slug}>
            <img src={`${assetPath}/${iconBySlug[category.slug] ?? defaultIcon}`} alt="" />
            <span>{category.name}</span>
          </a>
        ))}
      </div>

      <button
        className="category-arrow"
        type="button"
        aria-label="Faire défiler vers la droite"
        onClick={() => scroll(1)}
      >
        <img src={`${assetPath}/ef8e2.svg`} alt="" />
      </button>
    </section>
    <FeaturedEvents />
    </>
  );
}
