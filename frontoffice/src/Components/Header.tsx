import styles from "../styles/Header.module.css";
import { Link } from "react-router";
import { useState } from "react";

type User = { prenom: string; nom: string };

const Header = () => {
  const [open, setOpen] = useState(false);
  const [user] = useState<User | null>(null);

  return (
    <header className={styles.header}>
      <nav className={styles.nav}>
        <Link to="/">
          <img src="/logo.png" alt="LocaClick" className={styles.Logo} />
        </Link>

        <a
          href="http://localhost:5174/"
          className={styles.blogLink}
          onClick={() => setOpen(false)}
        >
          Blog
        </a>

        <button className={styles.burger} onClick={() => setOpen(!open)}>
          {open ? "x" : "☰"}
        </button>

        <div className={`${styles.links} ${open ? styles.open : ""}`}>
          <Link to="/catalogue" onClick={() => setOpen(false)}>
            Catalogues
          </Link>
          <Link to="/mes-reservations" onClick={() => setOpen(false)}>
            Mes Reservations<span className={styles.badge}>2</span>
          </Link>

          <div className={styles.action}>
            {user ? (
              <button className={styles.profile}>
                {user.prenom[0]}
                {user.nom[0]}
              </button>
            ) : (
              <>
                <Link to="/connexion" onClick={() => setOpen(false)}>
                  Connexion
                </Link>
                <Link to="/inscription" onClick={() => setOpen(false)}>
                  Inscription
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
