import { Router } from "express";
import { readFile } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "..", "data", "ipos.json");

const router = Router();

async function loadIpos() {
  const raw = await readFile(DATA_PATH, "utf-8");
  return JSON.parse(raw);
}

// Very simple rule-based "sentiment" score derived from GMP momentum + subscription.
// Swap this out for a real news-scraping model later -- see README.
function estimateSentiment(ipo) {
  const history = ipo.gmpHistory || [];
  const momentum =
    history.length >= 2
      ? history[history.length - 1].gmp - history[0].gmp
      : 0;
  const sub = ipo.subscription?.overall ?? 0;

  let score = 50; // neutral baseline
  score += Math.min(momentum / 4, 25); // GMP trending up boosts score
  score += Math.min(sub * 2, 25); // strong subscription boosts score
  score = Math.max(0, Math.min(100, Math.round(score)));

  let label = "Neutral";
  if (score >= 75) label = "Very Bullish";
  else if (score >= 60) label = "Bullish";
  else if (score <= 25) label = "Very Bearish";
  else if (score <= 40) label = "Bearish";

  return {
    score,
    label,
    predictedRetailSubscriptionX: Math.max(
      0.1,
      +((score / 100) * (sub || 3) * 1.15).toFixed(1)
    )
  };
}

router.get("/", async (req, res) => {
  try {
    const ipos = await loadIpos();
    const { status } = req.query;
    const filtered = status ? ipos.filter((i) => i.status === status) : ipos;
    const withSentiment = filtered.map((i) => ({
      ...i,
      sentiment: estimateSentiment(i)
    }));
    res.json(withSentiment);
  } catch (err) {
    res.status(500).json({ error: "Failed to load IPO data", detail: err.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const ipos = await loadIpos();
    const ipo = ipos.find((i) => i.id === req.params.id);
    if (!ipo) return res.status(404).json({ error: "IPO not found" });
    res.json({ ...ipo, sentiment: estimateSentiment(ipo) });
  } catch (err) {
    res.status(500).json({ error: "Failed to load IPO data", detail: err.message });
  }
});

router.get("/:id/gmp-history", async (req, res) => {
  try {
    const ipos = await loadIpos();
    const ipo = ipos.find((i) => i.id === req.params.id);
    if (!ipo) return res.status(404).json({ error: "IPO not found" });
    res.json(ipo.gmpHistory);
  } catch (err) {
    res.status(500).json({ error: "Failed to load GMP history", detail: err.message });
  }
});

export default router;
