import { useMemo } from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  topic1: string;
  topic2: string;
  timeRange: "2Y" | "1Y" | "6M";
}

interface DataPoint {
  month: string;
  t1: number;
  t2: number;
}

function generateTrendData(
  topic1: string,
  topic2: string,
  months: number,
): DataPoint[] {
  const now = new Date();
  const data: DataPoint[] = [];
  const isAI =
    topic1.toLowerCase().includes("artificial") ||
    topic1.toLowerCase().includes("ai") ||
    topic1.toLowerCase().includes("machine");
  const isEV =
    topic2.toLowerCase().includes("electric") ||
    topic2.toLowerCase().includes("ev") ||
    topic2.toLowerCase().includes("vehicle");
  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const label = d.toLocaleString("default", {
      month: "short",
      year: "2-digit",
    });
    const progress = (months - i) / months;
    const t1Base = isAI
      ? 35 + progress * 55 + Math.sin(progress * 8) * 5 + Math.random() * 4
      : 30 + progress * 40 + Math.sin(progress * 6) * 8 + Math.random() * 5;
    const t2Base = isEV
      ? 40 + progress * 35 + Math.cos(progress * 5) * 10 + Math.random() * 5
      : 25 + progress * 30 + Math.cos(progress * 7) * 7 + Math.random() * 5;
    data.push({
      month: label,
      t1: Math.round(Math.min(100, Math.max(10, t1Base))),
      t2: Math.round(Math.min(100, Math.max(10, t2Base))),
    });
  }
  return data;
}

const CustomTooltip = ({ active, payload, label, topic1, topic2 }: any) => {
  if (active && payload && payload.length) {
    return (
      <div
        className="rounded-lg px-3 py-2 shadow-lg"
        style={{
          background: "oklch(0.18 0.038 243)",
          border: "1px solid oklch(0.25 0.048 243)",
        }}
      >
        <p
          className="text-xs font-medium mb-1"
          style={{ color: "oklch(0.68 0.038 240)" }}
        >
          {label}
        </p>
        {payload.map((p: any) => (
          <p
            key={p.dataKey}
            className="text-xs font-semibold"
            style={{ color: p.color }}
          >
            {p.dataKey === "t1" ? topic1 : topic2}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function PopularityChart({ topic1, topic2, timeRange }: Props) {
  const months = timeRange === "2Y" ? 24 : timeRange === "1Y" ? 12 : 6;
  const data = useMemo(
    () => generateTrendData(topic1, topic2, months),
    [topic1, topic2, months],
  );

  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart
        data={data}
        margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
      >
        <defs>
          <linearGradient id="colorT1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#34D399" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#34D399" stopOpacity={0.0} />
          </linearGradient>
          <linearGradient id="colorT2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#60A5FA" stopOpacity={0.15} />
            <stop offset="95%" stopColor="#60A5FA" stopOpacity={0.0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.25 0.048 243)"
          vertical={false}
        />
        <XAxis
          dataKey="month"
          tick={{ fill: "oklch(0.68 0.038 240)", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
        />
        <YAxis
          tick={{ fill: "oklch(0.68 0.038 240)", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          domain={[0, 100]}
        />
        <Tooltip content={<CustomTooltip topic1={topic1} topic2={topic2} />} />
        <Legend
          wrapperStyle={{ paddingTop: "8px", fontSize: "12px" }}
          formatter={(value) => (
            <span style={{ color: value === "t1" ? "#34D399" : "#60A5FA" }}>
              {value === "t1" ? topic1 : topic2}
            </span>
          )}
        />
        <Area
          type="monotone"
          dataKey="t1"
          stroke="#34D399"
          strokeWidth={2}
          fill="url(#colorT1)"
          dot={false}
        />
        <Area
          type="monotone"
          dataKey="t2"
          stroke="#60A5FA"
          strokeWidth={2}
          fill="url(#colorT2)"
          dot={false}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
