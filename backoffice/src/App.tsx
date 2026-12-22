import { Link, Route, Routes } from "react-router";
import Blog from "./Pages/Blog";
import ArticleBlog from "./Pages/ArticleBlog";
import EditArticleBlog from "./Pages/EditArticleBlog";
import CreateArticleBlog from "./Pages/CreateArticleBlog";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/blog">Blog</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Blog />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<ArticleBlog />} />
          <Route path="/edit-article/:id" element={<EditArticleBlog />} />
          <Route path="/create-article" element={<CreateArticleBlog />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
