import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { addReservation } from "../utils/reservationsStorage";

type Article = {
  id: number;
  name: string;
  prix_jour: number;
  photo_url: string | null;
  description: string;
  etat: string;
  caution: number;
  penalite_de_retard?: number | null;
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
      <section>
        <Link to="/catalogue">Retour au catalogue</Link>
        <p role="alert">{error}</p>
      </section>
    );
  }

  if (!article) {
    return <p role="status">Chargement de l'article…</p>;
  }

  return (
    <article>
      <Link to="/catalogue">Retour au catalogue</Link>
      <h1>{article.name}</h1>
      {article.photo_url && <img src={article.photo_url} alt={article.name} />}
      <p>{article.description}</p>
      <p>Prix par jour : {article.prix_jour} €</p>
      <p>Caution : {article.caution} €</p>
      <p>État : {article.etat}</p>
      {article.penalite_de_retard != null && (
        <p>Pénalité de retard : {article.penalite_de_retard} € / jour</p>
      )}

      <div>
        <label htmlFor="jours-location">Nombre de jours :</label>
        <input
          id="jours-location"
          type="number"
          min={1}
          value={jours}
          onChange={(e) => setJours(Math.max(1, Number(e.target.value) || 1))}
        />
        <button type="button" onClick={handleReserve}>
          Réserver
        </button>
      </div>

      {reservedMessage && <p role="status">{reservedMessage}</p>}
    </article>
  );
}
