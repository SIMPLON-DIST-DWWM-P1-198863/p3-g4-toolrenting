import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

type BlogPost = {
  id: number;
  titre: string;
  contenu: string;
  date_creation: string;
};

export default function ArticleBlog() {
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const { id: rawId } = useParams();
  const id = Number(rawId);
  const navigate = useNavigate();

  useEffect(() => {
    if (!Number.isInteger(id) || id <= 0) return;

    async function fetchData() {
      const rawData = await fetch(`http://localhost:3500/blog/${id}`);
      if (!rawData.ok) return;

      const data: BlogPost = await rawData.json();
      setBlog(data);
    }

    fetchData();
  }, [id]);

  if (!blog) return <p>Loading...</p>;

  return (
    <article>
      <button type="button" onClick={() => navigate("/blog")}>
        Retour au blog
      </button>
      <h1>{blog?.titre}</h1>
      <p>{blog.contenu}</p>
      <p>{blog.date_creation}</p>
    </article>
  );
}
