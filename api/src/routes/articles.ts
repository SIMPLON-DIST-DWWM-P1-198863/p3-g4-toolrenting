import { Router } from "express";
import { db } from "../lib/database.js";

export const articlesRouter = Router();

articlesRouter.get("/", async (req, res) => {
  const { rows } = await db.query("SELECT id, title, createdAt FROM article;");
  res.json(rows);
});
