<<<<<<< HEAD
export default function Blog() {
  return <div>Blog</div>;
=======
import { useEffect, useState } from "react";
import { Link } from "react-router";

type BlogItem = {
  id: number;
  titre: string;
};

export default function Blog() {
  const [blogs, setBlogs] = useState<BlogItem[]>([]);

  useEffect(() => {
    async function fetchData() {
      const rawData = await fetch("http://localhost:3500/blog");
      const data = await rawData.json();
      setBlogs(data);
    }
    fetchData();
  }, []);

  return (
    <>
      <Link to="/">← Retour au catalogue</Link>
      <h1>BLOG</h1>

      <ul>
        {blogs.map((item) => (
          <li key={item.id}>
            <Link to={`/blog/${item.id}`}>{item.titre}</Link>
          </li>
        ))}
      </ul>
    </>
  );
>>>>>>> a7113c3f6c506153820053728d7287ec08c39adf
}
