import { Link, Route, Routes } from "react-router";
import HomePage from "./Pages/HomePage.tsx";

function App() {
  return (
    <>
      <header />
      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
