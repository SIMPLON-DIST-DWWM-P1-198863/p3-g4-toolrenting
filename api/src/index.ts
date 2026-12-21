import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { articlesRouter } from "./routes/articles.js";

config();
const { API_PORT, DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_DATABASE } =
  process.env;
const PORT = Number(API_PORT) || 3500;
const app = express();
app.use(cors());

app.use("/articles", articlesRouter);

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
