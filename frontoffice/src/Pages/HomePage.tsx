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
      const rawdata = await fetch("http://localhost:5193/articles");
      const data = await rawdata.json();
      setArticles(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <h1>Catalogue de location d'outils</h1>

      <p>61 outils dispinibles</p>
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
