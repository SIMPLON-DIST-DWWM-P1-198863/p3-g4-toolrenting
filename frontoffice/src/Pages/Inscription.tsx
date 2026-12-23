import { useState } from "react";
import styles from "../styles/Inscription.module.css";

const Inscription = () => {
  const [form, setForm] = useState({
    pseudo: "",
    motDePasse: "",
    nom: "",
    prenom: "",
    email: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(form);
  };

  return (
    <main className={styles.page}>
      <form className={styles.card} onSubmit={handleSubmit}>
        <h1>Créer un compte</h1>

        <div className={styles.grid}>
          <label>
            Pseudo
            <input
              name="pseudo"
              value={form.pseudo}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Mot de passe
            <input
              name="motDePasse"
              type="password"
              value={form.motDePasse}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Nom
            <input
              name="nom"
              value={form.nom}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Prénom
            <input
              name="prenom"
              value={form.prenom}
              onChange={handleChange}
              required
            />
          </label>
          <label className={styles.full}>
            Email
            <input
              name="email"
              type="email"
              value={form.email}
              onChange={handleChange}
              required
            />
          </label>
        </div>

        <button type="submit" className={styles.submit}>
          Créer
        </button>
      </form>
    </main>
  );
};

export default Inscription;
