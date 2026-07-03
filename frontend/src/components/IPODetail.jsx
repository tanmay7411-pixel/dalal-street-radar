import GMPChart from "./GMPChart.jsx";
import SentimentGauge from "./SentimentGauge.jsx";
import StatusPill from "./StatusPill.jsx";

function SubscriptionBar({ label, value }) {
  const pct = Math.min(value * 10, 100);
  return (
    <div className="flex items-center gap-3">
      <span className="w-16 text-xs font-mono text-ink-faint uppercase">{label}</span>
      <div className="flex-1 h-2 rounded-full bg-bg-panel overflow-hidden">
        <div
          className="h-full rounded-full bg-signal"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="w-12 text-right text-xs font-mono text-ink">{value}x</span>
    </div>
  );
}

export default function IPODetail({ ipo }) {
  if (!ipo) {
    return (
      <div className="h-full flex items-center justify-center text-ink-faint font-mono text-sm border border-dashed border-line rounded-lg p-10">
        Select an IPO to see the full radar readout
      </div>
    );
  }

  const positive = ipo.gmp >= 0;
  const estListing = ipo.priceBandHigh + ipo.gmp;

  return (
    <div className="border border-line rounded-lg bg-bg-panel p-5 flex flex-col gap-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 className="font-display text-xl text-ink font-semibold">{ipo.company}</h2>
          <p className="text-ink-faint text-sm mt-1">
            {ipo.sector} · {ipo.exchange}
          </p>
        </div>
        <StatusPill status={ipo.status} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 font-mono text-xs">
        <div className="border border-line rounded p-3">
          <div className="text-ink-faint mb-1">Price band</div>
          <div className="text-ink text-sm">₹{ipo.priceBandLow}–{ipo.priceBandHigh}</div>
        </div>
        <div className="border border-line rounded p-3">
          <div className="text-ink-faint mb-1">Current GMP</div>
          <div className={`text-sm ${positive ? "text-gain" : "text-loss"}`}>
            {positive ? "▲" : "▼"} ₹{Math.abs(ipo.gmp)}
          </div>
        </div>
        <div className="border border-line rounded p-3">
          <div className="text-ink-faint mb-1">Est. listing price</div>
          <div className="text-ink text-sm">₹{estListing}</div>
        </div>
        <div className="border border-line rounded p-3">
          <div className="text-ink-faint mb-1">
            {ipo.listingGainPct !== null ? "Listing gain" : "Issue size"}
          </div>
          <div className={`text-sm ${ipo.listingGainPct !== null ? (ipo.listingGainPct >= 0 ? "text-gain" : "text-loss") : "text-ink"}`}>
            {ipo.listingGainPct !== null ? `${ipo.listingGainPct}%` : `₹${ipo.issueSizeCr} Cr`}
          </div>
        </div>
      </div>

      <div>
        <h3 className="font-display text-sm text-ink-muted uppercase tracking-wide mb-2">
          GMP Trend
        </h3>
        <GMPChart history={ipo.gmpHistory} />
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div className="border border-line rounded-lg p-4 flex flex-col gap-3">
          <h3 className="font-display text-sm text-ink-muted uppercase tracking-wide">
            Subscription
          </h3>
          <SubscriptionBar label="Retail" value={ipo.subscription.retail} />
          <SubscriptionBar label="NII" value={ipo.subscription.nii} />
          <SubscriptionBar label="QIB" value={ipo.subscription.qib} />
          <SubscriptionBar label="Overall" value={ipo.subscription.overall} />
        </div>

        <SentimentGauge sentiment={ipo.sentiment} />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 font-mono text-xs text-ink-faint border-t border-line pt-4">
        <div>Opens <span className="text-ink">{ipo.openDate}</span></div>
        <div>Closes <span className="text-ink">{ipo.closeDate}</span></div>
        <div>Lists <span className="text-ink">{ipo.listingDate}</span></div>
        <div>Lot size <span className="text-ink">{ipo.lotSize} shares</span></div>
      </div>
    </div>
  );
}
