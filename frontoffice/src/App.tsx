import { Link, Navigate, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import ArticlePage from "./Pages/ArticlePage";
import Header from "./Components/Header";
import Inscription from "./Pages/Inscription";
import Connexion from "./Pages/Connexion";

function App() {
  return (
    <>
      <Header />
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
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
