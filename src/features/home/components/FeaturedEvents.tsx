import { storePages } from "../../../platformLinks";
import { useFeaturedEvents } from "../../store/store.queries";
import type { StoreEvent } from "../../store/store.types";

const dateFormatter = new Intl.DateTimeFormat("fr-FR", {
  weekday: "short",
  day: "numeric",
  month: "short",
});
const priceFormatter = new Intl.NumberFormat("fr-FR");

function formatDate(event: StoreEvent): string {
  const date = new Date(event.date);
  const day = Number.isNaN(date.getTime()) ? event.date : dateFormatter.format(date);
  return event.time ? `${day} · ${event.time}` : day;
}

function formatPrice(event: StoreEvent): string {
  if (event.price <= 0) return "Gratuit";
  return `À partir de ${priceFormatter.format(event.price)} ${event.currency ?? "FCFA"}`;
}

/** Événements « à la une » de Fééti Store, affichés sous le bandeau des catégories. */
export function FeaturedEvents() {
  const eventsQuery = useFeaturedEvents();
  // Section complémentaire : on ne l'affiche que si des événements à la une existent.
  if (!eventsQuery.data || eventsQuery.data.length === 0) return null;

  return (
    <section className="featured-events" aria-labelledby="featured-events-title">
      <div className="featured-events-heading">
        <div>
          <span className="eyebrow">Sur Fééti Store</span>
          <h2 id="featured-events-title">Événements à la une</h2>
        </div>
        <a className="text-link" href={storePages.events()}>
          Voir tous les événements <span>↗</span>
        </a>
      </div>
      <div className="featured-events-grid">
        {eventsQuery.data.map((event) => (
          <a className="featured-event" href={storePages.event(event.id)} key={event.id}>
            {event.image ? <img src={event.image} alt="" loading="lazy" /> : null}
            <div>
              <small>{event.category}</small>
              <h3>{event.title}</h3>
              <p>{formatDate(event)}</p>
              <p>{event.location}</p>
              <p>
                <b>{formatPrice(event)}</b>
              </p>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
