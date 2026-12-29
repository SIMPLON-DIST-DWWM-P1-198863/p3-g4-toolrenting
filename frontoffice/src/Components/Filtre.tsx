import { useEffect, useState } from "react";
import { Link } from "react-router";
import type { Article } from "../types/Article";
import styles from "../styles/Filtre.module.css";

const API_URL = "http://localhost:3500/catalogue";

const categories = [
  { id: 0, nom: "Tout voir" },
  { id: 1, nom: "Jardinage" },
  { id: 2, nom: "Bricolage" },
  { id: 3, nom: "Sport" },
  { id: 4, nom: "Piscine" },
  { id: 5, nom: "Camping" },
];

export default function Filtre() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [erreur, setErreur] = useState("");
  const [categorieChoisie, setCategorieChoisie] = useState(0);
  const [prixMax, setPrixMax] = useState(50);

  useEffect(() => {
    async function fetchData() {
      try {
        const rawData = await fetch(API_URL);
        const cleanData = (await rawData.json()) as Article[];
        setArticles(cleanData);
      } catch {
        setErreur("Impossible de charger le catalogue.");
      }
    }
    fetchData();
  }, []);

  const resultats = articles.filter((article) => {
    const bonneCategorie =
      categorieChoisie === 0 || article.id_categorie === categorieChoisie;
    const bonPrix = Number(article.prix_jour) <= prixMax;
    return bonneCategorie && bonPrix;
  });

  if (erreur) {
    return <p className={styles.erreur}>{erreur}</p>;
  }

  return (
    <div className={styles.layout}>
      <div className={styles.filtres}>
        <h3 className={styles.sousTitre}>Catégories</h3>
        <div className={styles.liste}>
          {categories.map((categorie) => (
            <label key={categorie.id} className={styles.choix}>
              <input
                type="radio"
                name="categorie"
                checked={categorieChoisie === categorie.id}
                onChange={() => setCategorieChoisie(categorie.id)}
              />
              {categorie.nom}
            </label>
          ))}
        </div>

        <div className={styles.prix}>
          <label htmlFor="prix" className={styles.sousTitre}>
            Prix max : {prixMax} €
          </label>
          <input
            type="range"
            id="prix"
            min="0"
            max="50"
            value={prixMax}
            onChange={(e) => setPrixMax(Number(e.target.value))}
          />
        </div>
      </div>

      <div>
        <h2 className={styles.titre}>
          {resultats.length} article(s) disponible(s)
        </h2>

        <ul className={styles.grille}>
          {resultats.map((article) => {
            const categorie = categories.find(
              (c) => c.id === article.id_categorie,
            );

            return (
              <li key={article.id} className={styles.carte}>
                <div>
                  <p className={styles.etiquette}>{categorie?.nom}</p>
                  <Link to={`/catalogue/${article.id}`} className={styles.nom}>
                    {article.name}
                  </Link>
                  <p className={styles.prixCarte}>
                    {Number(article.prix_jour)} € / jour
                  </p>
                </div>

                <div className={styles.photo}>
                  {article.photo_url && (
                    <img
                      src={article.photo_url}
                      alt={article.name}
                      className={styles.image}
                    />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
