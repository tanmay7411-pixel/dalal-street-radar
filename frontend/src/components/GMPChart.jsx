import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from "recharts";

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const value = payload[0].value;
  return (
    <div className="bg-bg-raised border border-line rounded px-3 py-2 font-mono text-xs">
      <div className="text-ink-faint">{label}</div>
      <div className={value >= 0 ? "text-gain" : "text-loss"}>
        GMP ₹{value}
      </div>
    </div>
  );
}

export default function GMPChart({ history = [] }) {
  const positive = history.length && history[history.length - 1].gmp >= 0;
  const color = positive ? "#00D68F" : "#FF4757";

  if (!history.length) {
    return (
      <div className="h-56 flex items-center justify-center text-ink-faint font-mono text-xs">
        No GMP history available
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={220}>
      <AreaChart data={history} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gmpFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity={0.35} />
            <stop offset="100%" stopColor={color} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="#1F2B2D" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="date"
          tick={{ fill: "#7C8C89", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={{ stroke: "#1F2B2D" }}
          tickLine={false}
          tickFormatter={(d) => d.slice(5)}
        />
        <YAxis
          tick={{ fill: "#7C8C89", fontSize: 10, fontFamily: "JetBrains Mono" }}
          axisLine={false}
          tickLine={false}
          width={40}
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="gmp"
          stroke={color}
          strokeWidth={2}
          fill="url(#gmpFill)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
