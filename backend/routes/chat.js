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

function buildContext(ipos) {
  return ipos
    .map(
      (i) =>
        `${i.company} [${i.status}] | Band ₹${i.priceBandLow}-${i.priceBandHigh} | GMP ₹${i.gmp} | Listing gain: ${
          i.listingGainPct !== null ? i.listingGainPct + "%" : "N/A (not listed yet)"
        }`
    )
    .join("\n");
}

// Lightweight rule-based fallback so the chatbot works out of the box,
// with zero API keys. If ANTHROPIC_API_KEY is set in .env, real Claude
// responses are used instead. See README for wiring up the real API.
function localAnswer(message, ipos) {
  const q = message.toLowerCase();

  const mentioned = ipos.find((i) =>
    q.includes(i.company.toLowerCase().split(" ")[0].toLowerCase())
  );

  if (mentioned) {
    return `${mentioned.company} is currently ${mentioned.status}. GMP stands at ₹${mentioned.gmp} against a price band of ₹${mentioned.priceBandLow}-₹${mentioned.priceBandHigh}. Overall subscription is ${mentioned.subscription.overall}x.${
      mentioned.listingGainPct !== null
        ? ` It listed with a gain of ${mentioned.listingGainPct}%.`
        : " It hasn't listed yet."
    }`;
  }

  if (q.includes("best") || q.includes("top") || q.includes("recommend")) {
    const top = [...ipos]
      .filter((i) => i.status !== "listed")
      .sort((a, b) => b.gmp / (b.priceBandHigh || 1) - a.gmp / (a.priceBandHigh || 1))[0];
    if (top) {
      return `Based on GMP-to-price-band ratio, ${top.company} is showing the strongest grey market interest right now, with a GMP of ₹${top.gmp} against a band of ₹${top.priceBandLow}-₹${top.priceBandHigh}. This isn't investment advice -- always check the RHP and do your own diligence.`;
    }
  }

  if (q.includes("gmp") || q.includes("grey market") || q.includes("grey-market")) {
    return "Grey Market Premium (GMP) is the unofficial premium at which IPO shares trade before listing. It's a sentiment indicator, not a guarantee -- GMP can and does move sharply right up to listing day. Check the GMP trend chart for any IPO on this page for the full history.";
  }

  if (q.includes("subscription") || q.includes("subscribed")) {
    return "Subscription numbers show how many times an IPO's shares on offer were bid for, broken down by Retail, NII (HNI) and QIB (institutional) categories. Strong QIB subscription is often read as a sign of institutional confidence.";
  }

  return "I can help you with GMP trends, subscription numbers, listing gain history, and which upcoming IPOs are generating the most buzz. Try asking about a specific company, or ask me for the 'top IPO by GMP' right now.";
}

router.post("/", async (req, res) => {
  const { message } = req.body || {};
  if (!message || typeof message !== "string") {
    return res.status(400).json({ error: "message (string) is required" });
  }

  try {
    const ipos = await loadIpos();

    // If a real Anthropic key is configured, use it for a much richer answer.
    if (process.env.ANTHROPIC_API_KEY) {
      const context = buildContext(ipos);
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": process.env.ANTHROPIC_API_KEY,
          "anthropic-version": "2023-06-01"
        },
        body: JSON.stringify({
          model: "claude-sonnet-4-6",
          max_tokens: 400,
          system:
            "You are the Dalal Street Radar assistant, an expert on Indian IPOs and Grey Market Premium (GMP). Be concise, use ₹ for currency, and always add a one-line disclaimer that GMP is not investment advice when giving recommendations. Use the IPO data provided as ground truth.",
          messages: [
            {
              role: "user",
              content: `Current IPO data:\n${context}\n\nUser question: ${message}`
            }
          ]
        })
      });

      if (response.ok) {
        const data = await response.json();
        const text = data.content?.find((b) => b.type === "text")?.text;
        if (text) return res.json({ reply: text, source: "claude" });
      }
      // fall through to local answer if the API call fails for any reason
    }

    return res.json({ reply: localAnswer(message, ipos), source: "local" });
  } catch (err) {
    res.status(500).json({ error: "Chat failed", detail: err.message });
  }
});

export default router;
