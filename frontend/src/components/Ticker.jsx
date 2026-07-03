export default function Ticker({ ipos }) {
  const items = ipos.length ? [...ipos, ...ipos] : [];

  return (
    <div className="w-full overflow-hidden border-y border-line bg-bg-panel">
      <div className="flex w-max animate-marquee py-2">
        {items.map((ipo, idx) => {
          const positive = ipo.gmp >= 0;
          return (
            <div
              key={`${ipo.id}-${idx}`}
              className="flex items-center gap-2 px-6 font-mono text-xs whitespace-nowrap border-r border-line/70"
            >
              <span className="text-ink-muted uppercase tracking-wide">{ipo.company}</span>
              <span className="text-ink-faint">GMP</span>
              <span className={positive ? "text-gain" : "text-loss"}>
                {positive ? "▲" : "▼"} ₹{Math.abs(ipo.gmp)}
              </span>
              <span className="text-ink-faint uppercase text-[10px] px-1.5 py-0.5 rounded border border-line">
                {ipo.status}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
