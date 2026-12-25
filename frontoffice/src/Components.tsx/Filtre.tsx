import { useEffect, useState } from "react";
import { Link } from "react-router";

const API_URL = "http://localhost:3500/catalogue";

type Article = {
  id: number;
  name: string;
  prix_jour: number;
  id_categorie: number;
  photo_url?: string | null;
  description?: string | null;
};

const categories = [
  { id: 0, nom: "Tout voir" },
  { id: 1, nom: "Jardinage" },
  { id: 2, nom: "Bricolage" },
  { id: 3, nom: "Sport" },
  { id: 4, nom: "Piscine" },
  { id: 5, nom: "Camping" },
];

export default function Filtre() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [erreur, setErreur] = useState("");
  const [categorieChoisie, setCategorieChoisie] = useState(0);
  const [prixMax, setPrixMax] = useState(50);

  useEffect(() => {
    async function fetchData() {
      try {
        const rawData = await fetch(API_URL);
        if (!rawData.ok) throw new Error("Erreur " + rawData.status);
        const cleanData = (await rawData.json()) as Article[];
        setArticles(cleanData);
      } catch {
        setErreur("Impossible de charger le catalogue.");
      }
    }
    fetchData();
  }, []);

  const resultats = articles.filter((article) => {
    const bonneCategorie =
      categorieChoisie === 0 || article.id_categorie === categorieChoisie;
    const bonPrix = Number(article.prix_jour) <= prixMax;
    return bonneCategorie && bonPrix;
  });

  if (erreur) {
    return <p role="alert">{erreur}</p>;
  }

  return (
    <>
      <section>
        <fieldset>
          <legend>Catégories :</legend>
          {categories.map((categorie) => (
            <label key={categorie.id}>
              <input
                type="radio"
                name="categorie"
                checked={categorieChoisie === categorie.id}
                onChange={() => setCategorieChoisie(categorie.id)}
              />
              {categorie.nom}
            </label>
          ))}
        </fieldset>

        <div>
          <label htmlFor="prix">Prix par jour :</label>
          <input
            type="range"
            id="prix"
            name="prix"
            min="0"
            max="50"
            step="1"
            value={prixMax}
            onChange={(e) => setPrixMax(Number(e.target.value))}
          />
          <p>Entre 0 € et {prixMax} €</p>
        </div>
      </section>

      <section>
        <p>{resultats.length} outil(s) trouvé(s)</p>
        {resultats.length === 0 && (
          <p>Aucun outil ne correspond à ces filtres.</p>
        )}
        <ul>
          {resultats.map((article) => (
            <li key={article.id}>
              <Link to={`/catalogue/${article.id}`}>{article.name}</Link> :{" "}
              {article.prix_jour} € / jour
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
