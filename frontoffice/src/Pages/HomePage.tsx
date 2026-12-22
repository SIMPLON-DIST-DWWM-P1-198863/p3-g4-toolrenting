import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";
import SearchBar from "../Components.tsx/SearchBar";

type Article = {
  id: number;
  name: string;
  prix_jour: number;
};

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3500/catalogue");
      const data = await rawData.json();
      setArticles(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <h2>Catalogue de location d'outils</h2>
      <SearchBar />
      <p>61 outils disponibles</p>
      <ul>
        {articles.map((article) => {
          return (
            <li key={article.id}>
              <Link to={`/blog/${article.id}`}>{article.name}</Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
