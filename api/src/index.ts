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
      "SELECT id, name, prix_jour, id_categorie FROM article ORDER BY id;",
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
      "SELECT id, name, prix_jour, photo_url, description, etat, caution, penalite_de_retard FROM article WHERE id = $1;",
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
      "INSERT INTO utilisateur (pseudo, email, mot_de_passe, nom, prenom) VALUES ($1, $2, $3, $4, $5) RETURNING id, pseudo, nom, prenom;",
      [pseudo, email, mot_de_passe, nom, prenom],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    console.error("POST /inscription error:", err);
    res.status(500).json({ error: "Erreur serveur" });
  }
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
