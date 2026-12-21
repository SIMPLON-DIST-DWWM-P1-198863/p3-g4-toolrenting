import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router";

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
      const rawData = await fetch("http://localhost:3500/article");
      const data = await rawData.json();
      setArticles(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <header>
        <h1>Catalogue de location d'outils</h1>
        <button type="button" onClick={() => navigate("/blog")}>
          Blog
        </button>
      </header>

      <p>61 outils disponibles</p>
      <ul>
        {articles.map((article) => (
          <li key={article.id}>
            <Link to={`/article/${article.id}`}>{article.name}</Link>
          </li>
        ))}
      </ul>
    </>
  );
}
