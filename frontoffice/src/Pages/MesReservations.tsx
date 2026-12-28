import { useState } from "react";
import { Link } from "react-router";
import styles from "../styles/MesReservations.module.css";
import {
  getReservations,
  removeReservation,
  type ReservationItem,
} from "../utils/reservationsStorage";

export default function MesReservations() {
  const [reservations, setReservations] = useState<ReservationItem[]>(() =>
    getReservations(),
  );

  function handleRemove(id: number) {
    setReservations(removeReservation(id));
  }

  function handleClear() {
    localStorage.removeItem("toolrenting_reservations");
    setReservations([]);
  }

  const totalLocation = reservations.reduce(
    (sum, item) => sum + Number(item.prix_jour) * Number(item.jours),
    0,
  );

  const totalCaution = reservations.reduce(
    (sum, item) => sum + Number(item.caution || 0),
    0,
  );

  return (
    <main className={styles.page}>
      <h1 className={styles.title}>Mes réservations</h1>

      {reservations.length === 0 ? (
        <p className={styles.empty}>
          Vous n&apos;avez aucune réservation pour le moment.{" "}
          <Link to="/catalogue" className={styles.emptyLink}>
            Parcourir le catalogue
          </Link>
        </p>
      ) : (
        <>
          <ul className={styles.list}>
            {reservations.map((item) => {
              const sousTotal = Number(item.prix_jour) * Number(item.jours);
              return (
                <li key={item.id} className={styles.item}>
                  <div>
                    <strong>{item.name}</strong>
                    <p>
                      {item.jours} jour(s) × {item.prix_jour} € ={" "}
                      {sousTotal.toFixed(2)} €
                    </p>
                    <small>Caution : {item.caution} €</small>
                  </div>
                  <button
                    type="button"
                    className={styles.removeBtn}
                    onClick={() => handleRemove(item.id)}
                  >
                    Retirer
                  </button>
                </li>
              );
            })}
          </ul>

          <div className={styles.summary}>
            <p>Total location : {totalLocation.toFixed(2)} €</p>
            <p>Total cautions : {totalCaution.toFixed(2)} €</p>
            <button
              type="button"
              className={styles.clearBtn}
              onClick={handleClear}
            >
              Vider la liste
            </button>
          </div>
        </>
      )}
    </main>
  );
}
