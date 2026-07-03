import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import iposRouter from "./routes/ipos.js";
import chatRouter from "./routes/chat.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5050;

app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "dalal-street-radar-backend" });
});

app.use("/api/ipos", iposRouter);
app.use("/api/chat", chatRouter);

app.listen(PORT, () => {
  console.log(`Dalal Street Radar backend running on http://localhost:${PORT}`);
});
