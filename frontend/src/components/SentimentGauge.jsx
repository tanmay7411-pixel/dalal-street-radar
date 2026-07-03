export default function SentimentGauge({ sentiment }) {
  if (!sentiment) return null;
  const { score, label, predictedRetailSubscriptionX } = sentiment;

  const color =
    score >= 60 ? "#00D68F" : score <= 40 ? "#FF4757" : "#F0B90B";

  return (
    <div className="border border-line rounded-lg bg-bg-raised p-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-display text-sm text-ink-muted uppercase tracking-wide">
          Sentiment Signal
        </h3>
        <span className="font-mono text-[10px] text-ink-faint">news-scrape v1</span>
      </div>

      <div className="flex items-end gap-3 mb-3">
        <span className="font-mono text-3xl font-semibold" style={{ color }}>
          {score}
        </span>
        <span className="font-mono text-xs text-ink-muted mb-1">/ 100 · {label}</span>
      </div>

      <div className="w-full h-2 rounded-full bg-bg-panel overflow-hidden mb-4">
        <div
          className="h-full rounded-full transition-all"
          style={{ width: `${score}%`, background: color }}
        />
      </div>

      <div className="flex items-center justify-between font-mono text-xs">
        <span className="text-ink-faint">Predicted retail subscription</span>
        <span className="text-ink">{predictedRetailSubscriptionX}x</span>
      </div>
    </div>
  );
}
