import { useEffect, useState } from "react";
<<<<<<< HEAD

import SearchBar from "../Components/SearchBar";
import Filtre from "../Components.tsx/Filtre";
=======
import { Link } from "react-router";
import SearchBar from "../Components/SearchBar";
import Filtre from "../Components/Filtre";
>>>>>>> e846f08ba9004b1e29457b842af30878785b7673

type Article = {
  id: number;
  name: string;
  prix_jour: number;
};

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        const rawData = await fetch("http://localhost:3500/catalogue", {
          signal: controller.signal,
        });

        if (!rawData.ok) {
          setError("Impossible de charger le catalogue.");
          return;
        }

        const data: Article[] = await rawData.json();
        setArticles(data);
      } catch (err) {
        if ((err as Error).name !== "AbortError") {
          setError("Erreur réseau lors du chargement du catalogue.");
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, []);

  if (error) {
    return <p role="alert">{error}</p>;
  }

  return (
    <>
      <h2>Catalogue de location d'outils</h2>
      <SearchBar />
      <Filtre />
      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            <Link to={`/catalogue/${article.id}`}>{article.name}</Link>{" "}
            {article.prix_jour} € par jour
          </li>
        ))}
      </ul>
    </>
  );
}
