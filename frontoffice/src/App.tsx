import { Link, Navigate, Route, Routes } from "react-router";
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
              <Link to="/catalogue">Catalogue</Link>
            </li>
          </ul>
        </nav>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/catalogue" replace />} />
          <Route path="/catalogue" element={<HomePage />} />
          <Route path="/catalogue/:id" element={<ArticlePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
