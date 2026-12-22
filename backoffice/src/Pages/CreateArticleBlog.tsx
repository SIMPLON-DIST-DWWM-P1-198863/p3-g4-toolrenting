import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router";

export default function CreateLogPage() {
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();

  const hSubmit = async (evt: FormEvent<HTMLFormElement>) => {
    evt.preventDefault();
    setError(null);

    const form = evt.currentTarget;
    const formData = new FormData(form);
    const payload = {
      titre: String(formData.get("titre") ?? "").trim(),
      contenu: String(formData.get("contenu") ?? "").trim(),
    };

    if (!payload.titre || !payload.contenu) {
      setError("Le titre et le contenu sont obligatoires.");
      return;
    }

    setIsSubmitting(true);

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

      form.reset();
      navigate("/blog");
    } catch {
      setError("Erreur réseau lors de l'envoi.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={hSubmit}>
      <label>
        Titre
        <input type="text" name="titre" required />
      </label>
      <label>
        Contenu
        <textarea name="contenu" required />
      </label>
      {error && <p role="alert">{error}</p>}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Enregistrement..." : "Enregistrer"}
      </button>
    </form>
  );
}
