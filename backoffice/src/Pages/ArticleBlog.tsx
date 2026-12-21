import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

type BlogPost = {
  id: number;
  titre: string;
  contenu: string;
  date_creation: string | null;
};

export default function ArticleBlog() {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { id: rawId } = useParams();
  const id = Number(rawId);
  const navigate = useNavigate();

  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) {
      setError("Identifiant d'article invalide.");
      setBlog(null);
      return;
    }

    const controller = new AbortController();

    async function fetchData() {
      setError(null);
      setBlog(null);

      try {
        const rawData = await fetch(`http://localhost:3500/blog/${id}`, {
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

        const data: BlogPost = await rawData.json();
        setBlog(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Erreur réseau lors du chargement de l'article.");
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [id]);

  if (error) {
    return (
      <article>
        <button type="button" onClick={() => navigate("/")}>
          Retour au blog
        </button>
        <p>{error}</p>
      </article>
    );
  }

  if (!blog) return <p>Loading...</p>;

  const formattedDate = blog.date_creation
    ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(
        new Date(blog.date_creation),
      )
    : null;

  return (
    <article>
      <button type="button" onClick={() => navigate("/")}>
        Retour au blog
      </button>
      <h1>{blog.titre}</h1>
      {formattedDate && (
        <time dateTime={blog.date_creation ?? undefined}>{formattedDate}</time>
      )}
      <p>{blog.contenu}</p>
    </article>
  );
}
