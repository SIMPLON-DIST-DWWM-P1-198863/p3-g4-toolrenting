import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { addReservation } from "../utils/reservationsStorage";
import styles from "../styles/ArticlePage.module.css";

type Article = {
  id: number;
  name: string;
  prix_jour: number;
  photo_url: string | null;
  description: string;
  etat: string;
  caution: number;
  penalite_de_retard?: number | null;
  note?: number | null;
  categorie_nom?: string | null;
  avis_client: string;
};

export default function ArticlePage() {
  const [article, setArticle] = useState<Article | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [jours, setJours] = useState(1);
  const [reservedMessage, setReservedMessage] = useState<string | null>(null);

  const { id: rawId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const id = Number(rawId);

  useEffect(() => {
    if (!rawId || !Number.isInteger(id) || id <= 0) {
      setError("Identifiant d'article invalide.");
      setArticle(null);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setError(null);
      setArticle(null);

      try {
        const rawData = await fetch(`http://localhost:3500/catalogue/${id}`, {
          signal: controller.signal,
        });

        if (!rawData.ok) {
          setError(
            rawData.status === 404
              ? "Article introuvable."
              : "Impossible de charger l'article.",
          );
          return;
        }

        const data: Article = await rawData.json();
        setArticle(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Erreur réseau lors du chargement de l'article.");
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [id, rawId]);

  function handleReserve() {
    if (!article) return;

    const nbJours = Math.max(1, Number(jours) || 1);
    addReservation({
      id: article.id,
      name: article.name,
      prix_jour: Number(article.prix_jour),
      photo_url: article.photo_url,
      caution: Number(article.caution),
      jours: nbJours,
    });

    setReservedMessage("Article ajouté à vos réservations.");
    navigate("/reservations");
  }

  if (error) {
    return (
      <section className={styles.statePage}>
        <Link to="/catalogue" className={styles.backLink}>
          ← Retour au catalogue
        </Link>
        <p className={styles.error} role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (!article) {
    return (
      <p className={styles.loading} role="status">
        Chargement de l'article…
      </p>
    );
  }

  return (
    <article className={styles.page}>
      <Link to="/catalogue" className={styles.backLink}>
        ← Retour au catalogue
      </Link>

      <div className={styles.media}>
        {article.photo_url ? (
          <img
            src={article.photo_url}
            alt={article.name}
            className={styles.image}
          />
        ) : (
          <div className={styles.photoPlaceholder}>
            <span className={styles.photoBadge}>Photo catalogue</span>
          </div>
        )}
      </div>

      <div className={styles.metaBar}>
        <div className={styles.metaBarLeft}>
          <span className={styles.pill}>N° {article.id}</span>
          {article.categorie_nom && (
            <span className={styles.pill}>{article.categorie_nom}</span>
          )}
        </div>
        <span className={styles.ratingPill}>
          {article.note != null
            ? `${Number(article.note).toFixed(1).replace(".", ",")} / 5`
            : "— / 5"}
        </span>
      </div>

      <h1 className={styles.title}>{article.name}</h1>

      <section className={styles.descriptionBox} aria-label="Description">
        <h2 className={styles.sectionLabel}>Description</h2>
        <p className={styles.description}>{article.description}</p>
      </section>

      <dl className={styles.meta}>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>État général</dt>
          <dd className={styles.metaValue}>{article.etat}</dd>
        </div>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>Caution requise</dt>
          <dd className={styles.metaValue}>{article.caution} €</dd>
        </div>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>Pénalité de retard</dt>
          <dd className={styles.metaValue}>
            {article.penalite_de_retard != null
              ? `${article.penalite_de_retard} € / jour`
              : "—"}
          </dd>
        </div>
        <div className={styles.metaRow}>
          <dt className={styles.metaLabel}>Montant location par jour</dt>
          <dd className={styles.metaValue}>
            {article.prix_jour != null ? `${article.prix_jour} € / jour` : "—"}
          </dd>
        </div>
      </dl>

      <section className={styles.reviewsSection} aria-label="Avis clients">
        <h2 className={styles.reviewsTitle}>Avis clients</h2>
        <div className={styles.reviewsBox}>
          {article.avis_client?.trim() ? (
            <p className={styles.reviewText}>
              « {article.avis_client.trim()} »
            </p>
          ) : (
            <p className={styles.reviewEmpty}>
              Aucun avis client pour le moment.
            </p>
          )}
        </div>
      </section>

      <section className={styles.reservationSection} aria-label="Réservation">
        <h2 className={styles.reservationTitle}>Réservation</h2>
        <div className={styles.bookingBox}>
          <label htmlFor="jours-location" className={styles.label}>
            Nombre de jours :
          </label>
          <input
            id="jours-location"
            className={styles.input}
            type="number"
            min={1}
            value={jours}
            onChange={(e) => setJours(Math.max(1, Number(e.target.value) || 1))}
          />
          <button
            type="button"
            className={styles.reserveBtn}
            onClick={handleReserve}
          >
            Réserver
          </button>
        </div>
      </section>

      {reservedMessage && (
        <p className={styles.reservedMessage} role="status">
          {reservedMessage}
        </p>
      )}
    </article>
  );
}
