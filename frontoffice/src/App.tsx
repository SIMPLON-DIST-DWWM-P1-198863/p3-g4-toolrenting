import { Link, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import ArticlePage from "./Pages/ArticlePage";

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
          <Route path="/blog/:rawId" element={<ArticlePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
