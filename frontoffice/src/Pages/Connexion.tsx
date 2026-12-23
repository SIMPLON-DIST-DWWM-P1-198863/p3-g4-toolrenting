import { useState } from "react";
import styles from "../styles/Connexion.module.css";

const Connexion = () => {
  const [form, setForm] = useState({ email: "", motDePasse: "" });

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
        <h1>Se connecter</h1>

        <label>
          Adresse mail
          <input
            name="email"
            type="email"
            value={form.email}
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

        <a href="#" className={styles.forgot}>
          Mot de passe oublié ?
        </a>

        <button type="submit" className={styles.submit}>
          Connexion
        </button>
      </form>
    </main>
  );
};

export default Connexion;
