import { useEffect, useState } from "react";
import { useParams } from "react-router";
import Blog from "./Blog";

type Article = {
  id: number;
  name: string;
  prix_jour: number;
  photo_url: string | null;
  description: string;
  etat: string;
  caution: number;
};

export default function ArticlePage() {
  const [article, setArticle] = useState<Article | null>(null);
  const { rawId } = useParams();
  const id = Number(rawId);

  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) return;

    async function fetchData() {
      const rawData = await fetch(`http://localhost:3500/article/${id}`);
      if (!rawData.ok) return;

      const data: Article = await rawData.json();
      setArticle(data);
    }

    fetchData();
  }, [id]);

  if (!article) return <p>Loading...</p>;

  return (
    <article>
      <h1>{article.name}</h1>
      {article.photo_url && <img src={article.photo_url} alt={article.name} />}
      <p>{article.description}</p>
      <p>Prix par jour : {article.prix_jour} €</p>
      <p>Caution : {article.caution}€</p>
      <p>Etat : {article.etat}</p>
    </article>
  );
  <Blog />;
}
