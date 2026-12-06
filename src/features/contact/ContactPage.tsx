import { useState, type ChangeEvent, type FormEvent } from "react";
import { ApiError } from "../../api/ApiError";
import { storePages } from "../../platformLinks";
import { useContactRequest, useStoreCountries } from "../store/store.queries";
import { contactReasons } from "../store/store.types";
import { contactRequestSchema, type ContactRequest } from "./contact.schemas";
import { usePageMeta } from "../../lib/seo";

const verticals = [
  "Concerts & festivals",
  "Clubs & soirées",
  "Conférences & salons",
  "Sport",
  "Culture & arts",
  "Événements religieux",
  "Restaurants, bars & loisirs",
  "Autre",
];

const emptyForm: ContactRequest = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  company: "",
  vertical: "",
  country: "",
  ticketsPerYear: "",
  averagePrice: "",
  reason: "ticketing",
  message: "",
  website: "",
};

type Field = keyof ContactRequest;

export function ContactPage() {
  usePageMeta({
    title: "Nous contacter",
    description: "Billetterie, streaming, contrôle d’accès ou partenariat : écrivez à l’équipe Fééti.",
    path: "/contact",
  });
  const countriesQuery = useStoreCountries();
  const contact = useContactRequest();
  const [form, setForm] = useState<ContactRequest>(emptyForm);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const update =
    (field: Field) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      setForm((current) => ({ ...current, [field]: event.target.value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const result = contactRequestSchema.safeParse(form);
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Vérifiez les informations saisies.");
      return;
    }
    try {
      await contact.mutateAsync(result.data);
      setSent(true);
      setForm(emptyForm);
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "Impossible d’envoyer votre demande, réessayez.",
      );
    }
  }

  const countries = countriesQuery.data ?? [];

  return (
    <main className="contact-page">
      <section className="contact-intro">
        <span className="eyebrow">Nous contacter</span>
        <h1>Parlons de votre projet.</h1>
        <p>
          Billetterie, diffusion en direct, contrôle d’accès ou partenariat : décrivez votre besoin,
          l’équipe Fééti vous répond par e-mail ou par téléphone.
        </p>
        <p className="contact-help">
          Une question sur un billet ou votre compte ? Consultez la{" "}
          <a href={storePages.faq}>FAQ de Fééti Store</a>.
        </p>
      </section>

      <section className="contact-card" aria-live="polite">
        {sent ? (
          <div className="contact-success">
            <h2>Merci, votre demande est envoyée.</h2>
            <p>Notre équipe vous recontacte dans les meilleurs délais.</p>
            <button className="button button-dark" type="button" onClick={() => setSent(false)}>
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <div className="contact-grid">
              <label>
                Prénom*
                <input value={form.firstName} onChange={update("firstName")} autoComplete="given-name" />
              </label>
              <label>
                Nom*
                <input value={form.lastName} onChange={update("lastName")} autoComplete="family-name" />
              </label>
              <label>
                E-mail professionnel*
                <input type="email" value={form.email} onChange={update("email")} autoComplete="email" />
              </label>
              <label>
                Téléphone*
                <input type="tel" value={form.phone} onChange={update("phone")} autoComplete="tel" />
              </label>
            </div>
            <label>
              Nom de la société*
              <input value={form.company} onChange={update("company")} autoComplete="organization" />
            </label>
            <div className="contact-grid">
              <label>
                Secteur d’activité*
                <select value={form.vertical} onChange={update("vertical")}>
                  <option value="" disabled>
                    Choisir…
                  </option>
                  {verticals.map((vertical) => (
                    <option key={vertical} value={vertical}>
                      {vertical}
                    </option>
                  ))}
                </select>
              </label>
              <label>
                Pays*
                <select value={form.country} onChange={update("country")}>
                  <option value="" disabled>
                    {countriesQuery.isPending ? "Chargement…" : "Choisir…"}
                  </option>
                  {countries.map((country) => (
                    <option key={country.code} value={country.name}>
                      {country.name}
                    </option>
                  ))}
                  <option value="Autre">Autre</option>
                </select>
              </label>
              <label>
                Billets payants prévus sur un an
                <input
                  inputMode="numeric"
                  placeholder="ex. 2 000"
                  value={form.ticketsPerYear}
                  onChange={update("ticketsPerYear")}
                />
              </label>
              <label>
                Prix moyen d’un billet
                <input
                  placeholder="ex. 10 000 FCFA"
                  value={form.averagePrice}
                  onChange={update("averagePrice")}
                />
              </label>
            </div>
            <label>
              Motif de votre demande*
              <select value={form.reason} onChange={update("reason")}>
                {contactReasons.map((reason) => (
                  <option key={reason.value} value={reason.value}>
                    {reason.label}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Votre message
              <textarea rows={4} value={form.message} onChange={update("message")} />
            </label>
            {/* Champ piège anti-robot, invisible pour les humains. */}
            <input
              className="contact-trap"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              value={form.website}
              onChange={update("website")}
            />
            {error ? (
              <p className="form-message form-error" role="alert">
                {error}
              </p>
            ) : null}
            <button className="button button-dark" type="submit" disabled={contact.isPending}>
              {contact.isPending ? "Envoi en cours…" : "Contacter l’équipe"} <span>↗</span>
            </button>
          </form>
        )}
      </section>
    </main>
  );
}
