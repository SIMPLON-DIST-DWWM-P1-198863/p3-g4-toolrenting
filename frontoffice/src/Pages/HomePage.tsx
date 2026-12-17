import { useEffect, useState } from "react";
import type { Article } from "../types/Article";

export default function HomePage() {
  const [articles, setArticles] = useState<Article[]>([]);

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
      <h1>blog</h1>
      <ul>
        {articles.map((article) => {
          return <li key={article.id}></li>;
        })}
      </ul>
    </>
  );
}
