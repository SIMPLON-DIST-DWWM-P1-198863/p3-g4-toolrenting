import { Link, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import ArticlePage from "./Pages/ArticlePage";
import Blog from "./Pages/Blog";
import ArticleBlog from "./Pages/ArticleBlog";

function App() {
  return (
    <>
      <header>
        <nav>
          <ul>
            <li>
              <Link to="/">HomePage</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/article/:rawId" element={<ArticlePage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:id" element={<ArticleBlog />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
