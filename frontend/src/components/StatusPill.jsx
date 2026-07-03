const STYLES = {
  upcoming: "text-amber border-amber/40 bg-amber/10",
  open: "text-gain border-gain/40 bg-gain/10",
  listed: "text-signal border-signal/40 bg-signal/10"
};

export default function StatusPill({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2 py-1 rounded-full border ${STYLES[status] || ""}`}
    >
      {status === "open" && (
        <span className="w-1.5 h-1.5 rounded-full bg-gain animate-pulseDot" />
      )}
      {status}
    </span>
  );
}
