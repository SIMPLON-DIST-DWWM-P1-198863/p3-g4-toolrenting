import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useParams } from "react-router";

type BlogPost = {
  id: number;
  titre: string;
  contenu: string;
  date_creation?: string | null;
};

export default function EditLogPage() {
  const { id: rawId } = useParams();
  const id = Number(rawId);
  const navigate = useNavigate();

  const [article, setArticle] = useState<BlogPost | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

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

        const cleanData = (await rawData.json()) as BlogPost;
        setArticle(cleanData);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Erreur réseau lors du chargement de l'article.");
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [id]);

  const hSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    if (!Number.isInteger(id) || id <= 0) return;

    setError(null);
    setIsSaving(true);

    const formData = new FormData(evt.currentTarget);
    const payload = {
      titre: String(formData.get("titre") ?? "").trim(),
      contenu: String(formData.get("contenu") ?? "").trim(),
    };

    try {
      const response = await fetch(`http://localhost:3500/blog/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        setError("Impossible d'enregistrer les modifications.");
        return;
      }

      navigate(`/blog/${id}`);
    } catch {
      setError("Erreur réseau lors de la mise à jour.");
    } finally {
      setIsSaving(false);
    }
  };

  if (error) {
    return (
      <section>
        <button type="button" onClick={() => navigate("/blog")}>
          Retour au blog
        </button>
        <p>{error}</p>
      </section>
    );
  }

  if (article === null) {
    return <p>Waiting for Log n°{rawId}...</p>;
  }

  return (
    <form onSubmit={hSubmit}>
      <label>
        Titre
        <input type="text" name="titre" defaultValue={article.titre} required />
      </label>
      <label>
        Contenu
        <textarea
          name="contenu"
          defaultValue={article.contenu}
          required
        ></textarea>
      </label>
      <button type="submit" disabled={isSaving}>
        {isSaving ? "Enregistrement..." : "Enregistrer"}
      </button>
    </form>
  );
}
