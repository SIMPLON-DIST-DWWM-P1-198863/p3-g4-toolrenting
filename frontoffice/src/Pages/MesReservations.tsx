import styles from "../styles/MesReservations.module.css";

export default function MesReservations() {
  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Mes réservations</h1>
      <p className={styles.empty}>
        Vous n'avez aucune réservation pour le moment.
      </p>
    </main>
  );
}
