import { useEffect, useMemo, useState } from "react";
import { fetchIpos } from "./api.js";
import Ticker from "./components/Ticker.jsx";
import IPOList from "./components/IPOList.jsx";
import IPODetail from "./components/IPODetail.jsx";
import Chatbot from "./components/Chatbot.jsx";

const FILTERS = [
  { key: "all", label: "All" },
  { key: "upcoming", label: "Upcoming" },
  { key: "open", label: "Open" },
  { key: "listed", label: "Listed" }
];

export default function App() {
  const [ipos, setIpos] = useState([]);
  const [filter, setFilter] = useState("all");
  const [selectedId, setSelectedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clock, setClock] = useState(new Date());

  useEffect(() => {
    const t = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    setLoading(true);
    fetchIpos()
      .then((data) => {
        setIpos(data);
        if (data.length) setSelectedId(data[0].id);
        setError(null);
      })
      .catch(() =>
        setError(
          "Couldn't reach the backend at :5050. Run `npm run dev` inside /backend."
        )
      )
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(
    () => (filter === "all" ? ipos : ipos.filter((i) => i.status === filter)),
    [ipos, filter]
  );

  const selected = useMemo(
    () => ipos.find((i) => i.id === selectedId),
    [ipos, selectedId]
  );

  const stats = useMemo(() => {
    if (!ipos.length) return null;
    const upcoming = ipos.filter((i) => i.status !== "listed").length;
    const avgGmpPct =
      ipos.reduce((acc, i) => acc + i.gmp / i.priceBandHigh, 0) / ipos.length;
    const bestListed = [...ipos]
      .filter((i) => i.listingGainPct !== null)
      .sort((a, b) => b.listingGainPct - a.listingGainPct)[0];
    return { upcoming, avgGmpPct: (avgGmpPct * 100).toFixed(1), bestListed };
  }, [ipos]);

  return (
    <div className="min-h-screen bg-bg text-ink flex flex-col">
      {/* Header */}
      <header className="border-b border-line px-5 sm:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded bg-gain/10 border border-gain/40 flex items-center justify-center font-display font-bold text-gain text-sm">
            DS
          </div>
          <div>
            <h1 className="font-display font-semibold text-base tracking-tight">
              Dalal Street Radar
            </h1>
            <p className="text-[10px] text-ink-faint font-mono uppercase tracking-widest">
              IPO &amp; GMP Intelligence
            </p>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2 font-mono text-xs text-ink-muted">
          <span className="w-2 h-2 rounded-full bg-gain animate-pulseDot" />
          Market feed live
          <span className="text-ink-faint">·</span>
          {clock.toLocaleTimeString("en-IN", { hour12: false })} IST
        </div>
      </header>

      {/* Ticker */}
      <Ticker ipos={ipos} />

      {/* Hero */}
      <section className="px-5 sm:px-8 py-8 border-b border-line">
        <div className="max-w-4xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold leading-tight">
            Every IPO. Every GMP tick. One radar screen.
          </h2>
          <p className="text-ink-muted text-sm mt-2 max-w-2xl">
            Track grey market premium against actual listing gains, watch subscription
            numbers move in real time, and let the sentiment bot tell you where retail
            money is heading next.
          </p>
        </div>

        {stats && (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-6 max-w-2xl font-mono">
            <div className="border border-line rounded-lg p-3">
              <div className="text-ink-faint text-[10px] uppercase tracking-wide">
                Active pipeline
              </div>
              <div className="text-xl text-ink mt-1">{stats.upcoming}</div>
            </div>
            <div className="border border-line rounded-lg p-3">
              <div className="text-ink-faint text-[10px] uppercase tracking-wide">
                Avg GMP / band
              </div>
              <div className="text-xl text-gain mt-1">{stats.avgGmpPct}%</div>
            </div>
            {stats.bestListed && (
              <div className="border border-line rounded-lg p-3 col-span-2 sm:col-span-1">
                <div className="text-ink-faint text-[10px] uppercase tracking-wide">
                  Best listing gain
                </div>
                <div className="text-sm text-gain mt-1 truncate">
                  {stats.bestListed.company.split(" ")[0]} · {stats.bestListed.listingGainPct}%
                </div>
              </div>
            )}
          </div>
        )}
      </section>

      {/* Main content */}
      <main className="flex-1 px-5 sm:px-8 py-6 grid lg:grid-cols-[360px_1fr] gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`font-mono text-xs uppercase tracking-wide px-3 py-1.5 rounded-full border transition-colors ${
                  filter === f.key
                    ? "border-gain text-gain bg-gain/10"
                    : "border-line text-ink-faint hover:text-ink"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          {loading && (
            <div className="text-ink-faint font-mono text-sm p-6 text-center">
              Loading market data…
            </div>
          )}

          {error && (
            <div className="text-loss font-mono text-xs p-4 border border-loss/40 rounded-lg bg-loss/5">
              {error}
            </div>
          )}

          {!loading && !error && (
            <IPOList ipos={filtered} selectedId={selectedId} onSelect={setSelectedId} />
          )}
        </div>

        <div>
          <IPODetail ipo={selected} />
        </div>
      </main>

      <footer className="border-t border-line px-5 sm:px-8 py-4 text-ink-faint text-[11px] font-mono flex flex-col sm:flex-row justify-between gap-2">
        <span>Dalal Street Radar — data shown is sample/mock data. Not investment advice.</span>
        <span>Built for tracking IPOs &amp; GMP across NSE/BSE.</span>
      </footer>

      <Chatbot />
    </div>
  );
}
