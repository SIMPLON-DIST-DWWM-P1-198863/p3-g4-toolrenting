import { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Article } from "../types/Article";

const API_URL = "http://localhost:3500/catalogue";

function SearchBar() {
  const [recherche, setRecherche] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [erreur, setErreur] = useState("");

  useEffect(() => {
    async function fetchData() {
      try {
        const rawData = await fetch(API_URL);
        if (!rawData.ok) throw new Error("Erreur " + rawData.status);
        const cleanData = (await rawData.json()) as Article[];
        setArticles(cleanData);
      } catch {
        setErreur("Impossible de charger les outils.");
      }
    }
    fetchData();
  }, []);

  const terme = recherche.trim().toLowerCase();

  const resultats =
    terme === ""
      ? []
      : articles.filter((article) =>
          article.name.toLowerCase().includes(terme),
        );

  return (
    <div>
      <input
        type="search"
        aria-label="Rechercher un outil"
        placeholder="Rechercher un outil"
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      {erreur && <p role="alert">{erreur}</p>}

      {terme !== "" && resultats.length === 0 && !erreur && (
        <p>Aucun outil ne correspond à « {recherche} ».</p>
      )}

      <ul>
        {resultats.map((article) => (
          <li key={article.id}>
            <Link to={`/catalogue/${article.id}`}>{article.name}</Link> :{" "}
            {article.prix_jour} € / jour
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchBar;
