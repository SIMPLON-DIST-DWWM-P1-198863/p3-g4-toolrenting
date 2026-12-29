import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import "../styles/Blog.css";

type BlogItem = {
  id: number;
  titre: string;
  date_creation?: string | null;
};

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const navigate = useNavigate();

  async function loadBlogs(signal?: AbortSignal) {
    setError(null);
    setIsLoading(true);

    try {
      const rawData = await fetch("http://localhost:3500/blog", { signal });

      if (!rawData.ok) {
        setError("Impossible de charger les articles du blog.");
        return;
      }

      const data: BlogItem[] = await rawData.json();
      setBlogs(data);
    } catch (err) {
      if ((err as Error).name !== "AbortError") {
        setError("Erreur réseau lors du chargement du blog.");
      }
    } finally {
      if (!signal?.aborted) {
        setIsLoading(false);
      }
    }
  }

  useEffect(() => {
    const controller = new AbortController();
    loadBlogs(controller.signal);
    return () => controller.abort();
  }, []);

  async function handleCreateArticle() {
    setError(null);
    setIsCreating(true);

    const payload = {
      titre: "Nouvel article",
      contenu: "Contenu de l'article.",
    };

    try {
      const response = await fetch("http://localhost:3500/blog", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.error ?? "Impossible de créer l'article.");
        return;
      }

      const created: BlogItem = await response.json();
      setBlogs((prev) => [...prev, created]);
    } catch {
      setError("Erreur réseau lors de la création.");
    } finally {
      setIsCreating(false);
    }
  }

  async function handleDeleteArticle(id: number) {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet article ?")) {
      return;
    }

    setError(null);
    setDeletingId(id);

    try {
      const response = await fetch(`http://localhost:3500/blog/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const body = await response.json().catch(() => null);
        setError(body?.error ?? "Impossible de supprimer l'article.");
        return;
      }

      setBlogs((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError("Erreur réseau lors de la suppression.");
    } finally {
      setDeletingId(null);
    }
  }

  if (error) {
    return (
      <section className="blog-page blog-page--state">
        <p className="blog-error" role="alert">
          {error}
        </p>
      </section>
    );
  }

  if (isLoading) {
    return (
      <section className="blog-page blog-page--state">
        <p className="blog-loading" role="status">
          Chargement des articles…
        </p>
      </section>
    );
  }

  return (
    <section className="blog-page">
      <div className="blog-toolbar">
        <a href="http://localhost:5173/catalogue" className="blog-back-btn">
          ← Retour au catalogue
        </a>
        <h1 className="blog-title">Blog</h1>
        <button
          type="button"
          className="blog-create-btn"
          disabled={isCreating}
          onClick={handleCreateArticle}
        >
          {isCreating ? "Création..." : "Créer un article"}
        </button>
      </div>

      {blogs.length === 0 ? (
        <p className="blog-empty">Aucun article pour le moment.</p>
      ) : (
        <ul className="blog-list">
          {blogs.map((item) => (
            <li key={item.id} className="blog-item">
              <Link className="blog-link" to={`/blog/${item.id}`}>
                {item.titre}
              </Link>
              <div className="blog-actions">
                <button
                  type="button"
                  className="blog-edit-btn"
                  onClick={() => navigate(`/edit-article/${item.id}`)}
                >
                  Éditer 📝
                </button>
                <button
                  type="button"
                  className="blog-delete-btn"
                  disabled={deletingId === item.id}
                  onClick={() => handleDeleteArticle(item.id)}
                  aria-label={`Supprimer ${item.titre}`}
                >
                  {deletingId === item.id ? "Suppression..." : "Supprimer"}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
