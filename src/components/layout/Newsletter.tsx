import { useState, type FormEvent } from "react";
import { ApiError } from "../../api/ApiError";
import { newsletterSchema } from "../../features/contact/contact.schemas";
import { useNewsletterSubscription } from "../../features/store/store.queries";

/** Inscription à « Les Fééties de la semaine », enregistrée par l'API de Fééti Store. */
export function Newsletter() {
  const subscription = useNewsletterSubscription();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const result = newsletterSchema.safeParse({ email });
    if (!result.success) {
      setError(result.error.issues[0]?.message ?? "Adresse e-mail invalide.");
      return;
    }
    try {
      await subscription.mutateAsync(result.data.email);
      setEmail("");
    } catch (requestError) {
      setError(
        requestError instanceof ApiError
          ? requestError.message
          : "L’inscription a échoué, réessayez.",
      );
    }
  }

  return (
    <section className="newsletter">
      <div className="newsletter-stamp">
        Chaque
        <br />
        vendredi
      </div>
      <div className="newsletter-copy">
        <span className="eyebrow">La newsletter Fééti</span>
        <h2>
          Recevez « Les Fééties
          <br />
          de la semaine »
        </h2>
        <p>
          Une sélection courte d’idées, de tendances et de bonnes pratiques pour faire grandir vos
          événements.
        </p>
      </div>
      {subscription.isSuccess ? (
        <div className="newsletter-success" role="status">
          <b>Vous êtes sur la liste.</b>
          <span>Rendez-vous vendredi dans votre boîte mail.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="newsletter-email">Votre adresse e-mail</label>
          <div>
            <input
              id="newsletter-email"
              type="email"
              placeholder="vous@exemple.com"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? "newsletter-error" : undefined}
            />
            <button type="submit" disabled={subscription.isPending}>
              {subscription.isPending ? "Envoi…" : "S’inscrire"} <span>↗</span>
            </button>
          </div>
          {error ? (
            <p id="newsletter-error" className="form-message form-error" role="alert">
              {error}
            </p>
          ) : null}
          <small>Pas de bruit. Uniquement de l’utile. Désinscription en un clic.</small>
        </form>
      )}
    </section>
  );
}
