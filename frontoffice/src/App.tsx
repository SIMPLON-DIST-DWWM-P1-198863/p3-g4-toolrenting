import { Navigate, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage";
import Blog from "./Pages/Blog";
import ArticlePage from "./Pages/ArticlePage";
import Header from "./Components/Header";
import Inscription from "./Pages/Inscription";
import Connexion from "./Pages/Connexion";
import MesReservations from "./Pages/MesReservations";

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/catalogue" replace />} />
          <Route path="/catalogue" element={<HomePage />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/catalogue/:id" element={<ArticlePage />} />
          <Route path="/inscription" element={<Inscription />} />
          <Route path="/connexion" element={<Connexion />} />
          <Route path="/mes-reservations" element={<MesReservations />} />
          <Route path="/reservations" element={<MesReservations />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
