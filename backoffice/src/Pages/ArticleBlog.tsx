import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import "../styles/ArticleBlog.css";

type BlogPost = {
  id: number;
  titre: string;
  contenu: string;
  date_creation: string | null;
};

export default function ArticleBlog() {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { id: rawId } = useParams<{ id: string }>();
  const id = Number(rawId);
  const navigate = useNavigate();

  useEffect(() => {
    if (!rawId || !Number.isInteger(id) || id <= 0) {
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
  }, [id, rawId]);

  if (error) {
    return (
      <section className="article-page article-page--state">
        <button
          type="button"
          className="article-back-btn"
          onClick={() => navigate("/")}
        >
          Retour au blog
        </button>
        <p className="article-error" role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="article-page article-page--state">
        <p className="article-loading" role="status">
          Chargement de l'article…
        </p>
      </section>
    );
  }

  const parsedDate = blog.date_creation ? new Date(blog.date_creation) : null;
  const formattedDate =
    parsedDate && !Number.isNaN(parsedDate.getTime())
      ? new Intl.DateTimeFormat("fr-FR", { dateStyle: "long" }).format(
          parsedDate,
        )
      : null;

  return (
    <article className="article-page">
      <header className="article-header">
        <button
          type="button"
          className="article-back-btn"
          onClick={() => navigate("/")}
        >
          Retour au blog
        </button>
        <h1 className="article-title">{blog.titre}</h1>
        {formattedDate && (
          <time
            className="article-date"
            dateTime={blog.date_creation ?? undefined}
          >
            {formattedDate}
          </time>
        )}
      </header>

      <div className="article-content">
        <p>{blog.contenu}</p>
      </div>
    </article>
  );
}
