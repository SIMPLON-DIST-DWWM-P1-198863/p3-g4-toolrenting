import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import type { Article } from "../types/Article";

const API_URL = "http://localhost:3500/catalogue";

function SearchBar() {
  const [recherche, setRecherche] = useState("");
  const [articles, setArticles] = useState<Article[]>([]);
  const [termeRecherche, setTermeRecherche] = useState("");

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch(API_URL);
      const cleanData = (await rawData.json()) as Article[];
      setArticles(cleanData);
    }
    fetchData();
  }, []);

  // Empêche la page de se recharger quand on appuie sur Entrée
  function hSearch(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
  }

  // Garde les articles dont le nom contient ce qui est tapé
  const resultats = articles.filter((article) =>
    article.name.toLowerCase().includes(recherche.toLowerCase()),
  );

  return (
    <main>
      <form onSubmit={hSearch}>
        <input
          type="search"
          name="article"
          placeholder="Rechercher un outil"
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
        <button type="submit">Entrer</button>
      </form>

      <ul>
        {resultats.map((article) => (
          <li key={article.id}>
            <Link to={`/article/${article.id}`}>{article.name}</Link> :{" "}
            {article.prix_jour} € / jour
          </li>
        ))}
      </ul>
    </main>
  );
}

export default SearchBar;
