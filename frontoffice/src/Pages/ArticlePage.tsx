import { useEffect, useState } from "react";
import { useParams } from "react-router";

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
  const { id: rawId } = useParams();
  const id = Number(rawId);

  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) {
      setError("Identifiant d'article invalide.");
      setArticle(null);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setError(null);
      setArticle(null);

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
    }

    fetchData();

    return () => controller.abort();
  }, [id]);

  return (
    <>
      {error ? (
        <p>{error}</p>
      ) : !article ? (
        <p>Loading...</p>
      ) : (
        <article>
          <h1>{article.name}</h1>
          {article.photo_url && (
            <img src={article.photo_url} alt={article.name} />
          )}
          <p>{article.description}</p>
          <p>Prix par jour : {article.prix_jour} €</p>
          <p>Caution : {article.caution} €</p>
          <p>État : {article.etat}</p>
        </article>
      )}
    </>
  );
}
