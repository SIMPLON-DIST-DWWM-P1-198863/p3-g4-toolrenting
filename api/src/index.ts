import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { Pool } from "pg";
import { articlesRouter } from "./routes/articles.js";

config();
const { API_PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_DATABASE } =
  process.env;
const PORT = Number(API_PORT);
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

app.get("/catalogue", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, name, prix_jour FROM article ORDER BY id;",
  );
  res.json(rows);
});

app.get("/catalogue/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  const { rows } = await db.query(
    "SELECT id, name, prix_jour, photo_url, description, etat, caution, penalite_de_retard FROM article WHERE id = $1;",
    [id],
  );

  if (rows.length === 0) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json(rows[0]);
});

app.get("/blog", async (req, res) => {
  const { rows } = await db.query("SELECT id, titre FROM blog;");
  res.json(rows);
});

app.get("/blog/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  const { rows } = await db.query(
    "SELECT id, titre, contenu, date_creation FROM blog WHERE id = $1;",
    [id],
  );

  if (rows.length === 0) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json(rows[0]);
});

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
