import SearchBar from "../Components/SearchBar";
import Filtre from "../Components/Filtre";
import styles from "../styles/HomePage.module.css";

export default function HomePage() {
  return (
    <div className={styles.page}>
      <div className={styles.hero}>
        <h2 className={styles.slogan}>Le bon matériel, au bon moment.</h2>
        <p>
          Louez en ligne vos équipements de jardinage, de bricolage et de sport,
          aux dates qui vous conviennent !
        </p>
      </div>

      <div className={styles.recherche}>
        <SearchBar />
      </div>

      <Filtre />
    </div>
  );
}
