import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { articlesRouter } from "./routes/articles.js";

config();

const { API_PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_DATABASE } =
  process.env;
const PORT = Number(API_PORT) || 3500;

const app = express();
app.use(cors());
app.use(express.json());

app.use("/blog", articlesRouter);

const db = new Pool({
  host: DB_HOST,
  port: Number(DB_PORT) || 5432,
  user: DB_USER,
  password: DB_PASSWORD,
  database: DB_DATABASE,
});

app.get("/catalogue", async (_req, res) => {
  try {
    const { rows } = await db.query(
      "SELECT id, name, prix_jour, photo_url, id_categorie FROM article ORDER BY id;",
    );
    res.json(rows);
  } catch (err) {
    console.error("GET /catalogue error:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.get("/catalogue/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  try {
    const { rows } = await db.query(
      "SELECT id, name, prix_jour, photo_url, description, etat, caution, penalite_de_retard, note, avis_client FROM article WHERE id = $1;",
      [id],
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: "Article introuvable" });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error("GET /catalogue/:id error:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.post("/inscription", async (req, res) => {
  const { pseudo, email, mot_de_passe, nom, prenom } = req.body;

  if (!pseudo || !email || !mot_de_passe || !nom || !prenom) {
    return res.status(400).json({ error: "Champs manquants" });
  }

  try {
    const { rows } = await db.query(
      "INSERT INTO utilisateur (pseudo, email, mot_de_passe, nom, prenom, date_creation) VALUES ($1, $2, $3, $4, $5, NOW()) RETURNING id, pseudo, nom, prenom;",
      [pseudo, email, mot_de_passe, nom, prenom],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("POST /inscription error:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.post("/reservations", async (req, res) => {
  const { id_article, date_debut, date_fin, jours } = req.body ?? {};

  const articleId = Number(id_article);
  if (!Number.isInteger(articleId) || articleId <= 0) {
    return res.status(400).json({ error: "id_article invalide" });
  }

  let startDate: Date;
  let endDate: Date;
  let nbJours: number;

  if (date_debut && date_fin) {
    startDate = new Date(date_debut);
    endDate = new Date(date_fin);

    if (Number.isNaN(startDate.getTime()) || Number.isNaN(endDate.getTime())) {
      return res.status(400).json({ error: "Dates invalides" });
    }

    const diffMs = endDate.getTime() - startDate.getTime();
    nbJours = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (nbJours <= 0) {
      return res
        .status(400)
        .json({ error: "date_fin doit être postérieure à date_debut" });
    }
  } else {
    nbJours = Number(jours);
    if (!Number.isInteger(nbJours) || nbJours <= 0) {
      return res
        .status(400)
        .json({ error: "Fournis soit date_debut/date_fin, soit jours > 0" });
    }
    startDate = new Date();
    endDate = new Date(startDate.getTime() + nbJours * 24 * 60 * 60 * 1000);
  }

  try {
    // 1. Récupérer le prix/jour et la caution réels depuis PostgreSQL (évite de faire confiance au front)
    const { rows: articleRows } = await db.query(
      "SELECT id, prix_jour, caution FROM article WHERE id = $1;",
      [articleId],
    );

    if (articleRows.length === 0) {
      return res.status(404).json({ error: "Article introuvable" });
    }

    const prixJour = Number(articleRows[0].prix_jour);
    const caution = Number(articleRows[0].caution);
    const montantTotal = Number((prixJour * nbJours).toFixed(2));

    // 2. Insérer la réservation (adapte les noms de colonnes à ta table reservation)
    const { rows } = await db.query(
      `INSERT INTO reservation (
         id_article,
         date_debut,
         date_fin,
         jours,
         montant_total,
         caution
       )
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING *;`,
      [
        articleId,
        startDate.toISOString().slice(0, 10),
        endDate.toISOString().slice(0, 10),
        nbJours,
        montantTotal,
        caution,
      ],
    );

    return res.status(201).json(rows[0]);
  } catch (err) {
    console.error("POST /reservations error:", err);
    return res.status(500).json({ error: "Erreur serveur" });
  }
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
