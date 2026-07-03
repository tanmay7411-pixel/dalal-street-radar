import StatusPill from "./StatusPill.jsx";

export default function IPOList({ ipos, selectedId, onSelect }) {
  if (!ipos.length) {
    return (
      <div className="text-ink-faint font-mono text-sm p-6 text-center border border-dashed border-line rounded-lg">
        No IPOs match this filter.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      {ipos.map((ipo) => {
        const active = ipo.id === selectedId;
        const positive = ipo.gmp >= 0;
        const gmpPct = ipo.priceBandHigh
          ? ((ipo.gmp / ipo.priceBandHigh) * 100).toFixed(1)
          : "0.0";

        return (
          <button
            key={ipo.id}
            onClick={() => onSelect(ipo.id)}
            className={`text-left rounded-lg border px-4 py-3 transition-colors ${
              active
                ? "border-gain/50 bg-gain/5"
                : "border-line bg-bg-panel hover:border-ink-faint"
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-display text-sm text-ink font-medium">
                  {ipo.company}
                </div>
                <div className="text-ink-faint text-xs mt-0.5">{ipo.sector}</div>
              </div>
              <StatusPill status={ipo.status} />
            </div>

            <div className="flex items-center justify-between mt-3 font-mono text-xs">
              <span className="text-ink-muted">
                ₹{ipo.priceBandLow}–{ipo.priceBandHigh}
              </span>
              <span className={positive ? "text-gain" : "text-loss"}>
                {positive ? "▲" : "▼"} ₹{Math.abs(ipo.gmp)} ({gmpPct}%)
              </span>
            </div>
          </button>
        );
      })}
    </div>
  );
}
