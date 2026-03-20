import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

interface Props {
  topic1: string;
  topic2: string;
}

function getPlatformData(topic1: string, topic2: string) {
  const isAI =
    topic1.toLowerCase().includes("ai") ||
    topic1.toLowerCase().includes("artificial");
  return [
    { platform: "TikTok", [topic1]: isAI ? 72 : 58, [topic2]: isAI ? 85 : 68 },
    { platform: "YouTube", [topic1]: isAI ? 88 : 74, [topic2]: isAI ? 76 : 82 },
    {
      platform: "Google Trends",
      [topic1]: isAI ? 95 : 80,
      [topic2]: isAI ? 68 : 72,
    },
    {
      platform: "X / Twitter",
      [topic1]: isAI ? 90 : 65,
      [topic2]: isAI ? 62 : 58,
    },
  ];
}

const CustomTooltip = ({ active, payload, label }: any) => {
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
            key={p.name}
            className="text-xs font-semibold"
            style={{ color: p.color }}
          >
            {p.name}: {p.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export function PlatformChart({ topic1, topic2 }: Props) {
  const data = getPlatformData(topic1, topic2);
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
      >
        <CartesianGrid
          strokeDasharray="3 3"
          stroke="oklch(0.25 0.048 243)"
          horizontal={false}
        />
        <XAxis
          type="number"
          tick={{ fill: "oklch(0.68 0.038 240)", fontSize: 11 }}
          tickLine={false}
          axisLine={false}
          domain={[0, 100]}
        />
        <YAxis
          type="category"
          dataKey="platform"
          tick={{ fill: "oklch(0.68 0.038 240)", fontSize: 12 }}
          tickLine={false}
          axisLine={false}
          width={100}
        />
        <Tooltip content={<CustomTooltip />} />
        <Legend
          wrapperStyle={{ paddingTop: "8px", fontSize: "12px" }}
          formatter={(value) => (
            <span style={{ color: value === topic1 ? "#34D399" : "#60A5FA" }}>
              {value}
            </span>
          )}
        />
        <Bar
          dataKey={topic1}
          fill="#34D399"
          radius={[0, 4, 4, 0]}
          barSize={10}
        />
        <Bar
          dataKey={topic2}
          fill="#60A5FA"
          radius={[0, 4, 4, 0]}
          barSize={10}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
