import { Router } from "express";
import { db } from "../lib/database.js";

export const articlesRouter = Router();

articlesRouter.get("/", async (req, res) => {
  const { rows } = await db.query(
    "SELECT id, titre, date_creation FROM blog ORDER BY id;",
  );
  res.json(rows);
});

articlesRouter.get("/:rawId", async (req, res) => {
  const id = Number(req.params.rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  const { rows } = await db.query(
    "SELECT id, titre, date_creation, contenu FROM blog WHERE id = $1;",
    [id],
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json(rows[0]);
});

articlesRouter.post("/", async (req, res) => {
  const { titre, contenu } = req.body;
  const { rows } = await db.query(
    "INSERT INTO blog (titre, contenu, date_creation) VALUES ($1, $2, NOW()) RETURNING id, titre, contenu, date_creation;",
    [titre, contenu],
  );
  res.status(201).json(rows[0]);
});

articlesRouter.put("/:rawId", async (req, res) => {
  const id = Number(req.params.rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  const { titre, contenu } = req.body;
  const { rows } = await db.query(
    "UPDATE blog SET titre = $1, contenu = $2 WHERE id = $3 RETURNING id, titre, contenu, date_creation;",
    [titre, contenu, id],
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json(rows[0]);
});

articlesRouter.delete("/:rawId", async (req, res) => {
  const id = Number(req.params.rawId);
  if (!Number.isInteger(id) || id <= 0) {
    return res.status(400).json({ error: "ID invalide" });
  }

  const { rows } = await db.query(
    "DELETE FROM blog WHERE id = $1 RETURNING id;",
    [id],
  );
  if (rows.length === 0) {
    return res.status(404).json({ error: "Article introuvable" });
  }

  res.json({ deleted: true, id: rows[0].id });
});
