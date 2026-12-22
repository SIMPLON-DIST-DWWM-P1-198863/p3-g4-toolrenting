import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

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

  if (error) return <p role="alert">{error}</p>;
  if (isLoading) return <p>Loading...</p>;

  return (
    <section>
      <div>
        <button
          type="button"
          disabled={isCreating}
          onClick={handleCreateArticle}
        >
          {isCreating ? "Création..." : "Créer un article"}
        </button>
      </div>

      <ul>
        {blogs.map((item) => (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => navigate(`/edit-article/${item.id}`)}
            >
              Éditer 📝
            </button>
            <Link to={`/blog/${item.id}`}>{item.titre}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
