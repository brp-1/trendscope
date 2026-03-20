import { PlatformChart } from "@/components/PlatformChart";
import { PopularityChart } from "@/components/PopularityChart";
import { ShoppingTab } from "@/components/ShoppingTab";
import { Sidebar } from "@/components/Sidebar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/sonner";
import { usePopularTopics, useSaveComparison } from "@/hooks/useQueries";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Bookmark,
  CheckCircle2,
  Clock,
  Loader2,
  Search,
  ShoppingBag,
  TrendingUp,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const queryClient = new QueryClient();

const DEFAULT_TOPICS = [
  "Artificial Intelligence",
  "Electric Vehicles",
  "Blockchain",
  "Metaverse",
  "Quantum Computing",
  "Renewable Energy",
  "Cryptocurrency",
  "Space Tourism",
  "Generative AI",
  "Autonomous Vehicles",
];

const NEWS_CARDS = [
  {
    title: "AI Surpasses Human Performance on Key Benchmarks",
    snippet:
      "New models demonstrate unprecedented capabilities across reasoning and coding tasks.",
    date: "Mar 18, 2026",
    tag: "AI",
  },
  {
    title: "Electric Vehicle Sales Hit Record High in Q1 2026",
    snippet:
      "Global EV adoption accelerates as battery costs continue to fall below $80/kWh.",
    date: "Mar 15, 2026",
    tag: "EV",
  },
  {
    title: "Tech Giants Race to Deploy AI Agents at Scale",
    snippet:
      "Enterprise adoption of autonomous AI agents grows 200% year-over-year.",
    date: "Mar 12, 2026",
    tag: "Tech",
  },
  {
    title: "New Solid-State Batteries Promise 2x Range for EVs",
    snippet:
      "Breakthrough battery technology could reach mass production by late 2027.",
    date: "Mar 10, 2026",
    tag: "Energy",
  },
];

function getInsights(topic1: string, topic2: string): string[] {
  const t1 = topic1.toLowerCase();
  const t2 = topic2.toLowerCase();
  const aiRelated =
    t1.includes("ai") || t1.includes("artificial") || t1.includes("machine");
  const evRelated =
    t2.includes("electric") || t2.includes("ev") || t2.includes("vehicle");
  return [
    `${topic1} interest has grown ${aiRelated ? "340%" : "180%"} in the past 2 years`,
    `${topic2} peaked during ${evRelated ? "Q3 2024" : "Q1 2025"} with maximum search volume`,
    `${topic1} leads on Google Trends with ${aiRelated ? "95" : "80"} popularity score`,
    `${topic2} dominates ${evRelated ? "YouTube" : "TikTok"} with the highest video engagement`,
    `Combined search interest up ${aiRelated && evRelated ? "215%" : "140%"} vs. 2023 baseline`,
  ];
}

function buildGoogleTrendsUrl(topic1: string, topic2: string) {
  const req = JSON.stringify({
    comparisonItem: [
      { keyword: topic1, geo: "", time: "today 12-m" },
      { keyword: topic2, geo: "", time: "today 12-m" },
    ],
    category: 0,
    property: "",
  });
  return `https://trends.google.com/trends/embed/explore/TIMESERIES?req=${encodeURIComponent(req)}&tz=-60&eq=date=today+12-m`;
}

function TrendsTab() {
  const [topic1, setTopic1] = useState("Artificial Intelligence");
  const [topic2, setTopic2] = useState("Electric Vehicles");
  const [timeRange, setTimeRange] = useState<"2Y" | "1Y" | "6M">("2Y");
  const [region, setRegion] = useState<"Global" | "USA">("Global");
  const [search, setSearch] = useState("");

  const { data: backendTopics } = usePopularTopics();
  const { mutate: saveComparison, isPending: isSaving } = useSaveComparison();

  const chips =
    backendTopics && backendTopics.length > 0 ? backendTopics : DEFAULT_TOPICS;
  const insights = useMemo(() => getInsights(topic1, topic2), [topic1, topic2]);
  const googleTrendsUrl = buildGoogleTrendsUrl(topic1, topic2);

  const handleChipClick = (chip: string) => {
    if (chip !== topic1 && chip !== topic2) {
      setTopic1(chip);
    }
  };

  const handleSave = () => {
    saveComparison(
      { topic1, topic2 },
      {
        onSuccess: () => toast.success("Comparison saved!"),
        onError: () => toast.error("Failed to save comparison"),
      },
    );
  };

  return (
    <>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <div className="flex items-start justify-between mb-2">
          <div>
            <h1
              className="text-3xl font-bold tracking-tight"
              style={{ color: "#EAF0F8" }}
            >
              Compare Topics & Visualize Popularity
            </h1>
            <p
              className="mt-1 text-sm"
              style={{ color: "oklch(0.68 0.038 240)" }}
            >
              Discover trends, compare growth, and uncover insights across the
              internet.
            </p>
          </div>
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 text-sm font-medium rounded-lg px-4 py-2"
            style={{
              background: "oklch(0.79 0.19 162 / 0.15)",
              color: "#34D399",
              border: "1px solid oklch(0.79 0.19 162 / 0.3)",
            }}
            data-ocid="dashboard.save_button"
          >
            {isSaving ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Bookmark className="w-4 h-4" />
            )}
            Save Comparison
          </Button>
        </div>
      </motion.div>

      {/* Search */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-4"
      >
        <div className="relative">
          <Search
            className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
            style={{ color: "oklch(0.68 0.038 240)" }}
          />
          <input
            type="text"
            placeholder="Search any topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
            style={{
              background: "oklch(0.15 0.036 243)",
              border: "1px solid oklch(0.25 0.048 243)",
              color: "#EAF0F8",
            }}
            data-ocid="dashboard.search_input"
          />
        </div>
      </motion.div>

      {/* Suggestion Chips */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="flex flex-wrap gap-2 mb-6"
      >
        {chips.map((chip) => (
          <button
            type="button"
            key={chip}
            onClick={() => handleChipClick(chip)}
            className="px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
            style={{
              background:
                chip === topic1
                  ? "oklch(0.79 0.19 162 / 0.15)"
                  : chip === topic2
                    ? "oklch(0.67 0.17 254 / 0.15)"
                    : "oklch(0.15 0.036 243)",
              border:
                chip === topic1
                  ? "1px solid oklch(0.79 0.19 162 / 0.4)"
                  : chip === topic2
                    ? "1px solid oklch(0.67 0.17 254 / 0.4)"
                    : "1px solid oklch(0.25 0.048 243)",
              color:
                chip === topic1
                  ? "#34D399"
                  : chip === topic2
                    ? "#60A5FA"
                    : "oklch(0.68 0.038 240)",
            }}
            data-ocid="dashboard.tab"
          >
            {chip}
          </button>
        ))}
      </motion.div>

      {/* Topic Selectors */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <TopicSelector
          value={topic1}
          onChange={setTopic1}
          color="#34D399"
          label="Topic A"
          ocid="dashboard.input"
        />
        <TopicSelector
          value={topic2}
          onChange={setTopic2}
          color="#60A5FA"
          label="Topic B"
          ocid="dashboard.input"
        />
      </motion.div>

      {/* Popularity Over Time */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25 }}
        className="rounded-xl p-6 mb-5"
        style={{
          background: "oklch(0.135 0.032 243)",
          border: "1px solid oklch(0.25 0.048 243)",
        }}
      >
        <div className="flex items-center justify-between mb-5">
          <div>
            <h2
              className="text-base font-semibold"
              style={{ color: "#EAF0F8" }}
            >
              Popularity Over Time
            </h2>
            <p
              className="text-xs mt-0.5"
              style={{ color: "oklch(0.68 0.038 240)" }}
            >
              Past{" "}
              {timeRange === "2Y"
                ? "24 Months"
                : timeRange === "1Y"
                  ? "12 Months"
                  : "6 Months"}{" "}
              — Interest Score (0–100)
            </p>
          </div>
          <div className="flex items-center gap-3">
            <FilterGroup
              options={["2Y", "1Y", "6M"]}
              value={timeRange}
              onChange={(v) => setTimeRange(v as "2Y" | "1Y" | "6M")}
              ocid="dashboard.toggle"
            />
            <FilterGroup
              options={["Global", "USA"]}
              value={region}
              onChange={(v) => setRegion(v as "Global" | "USA")}
              ocid="dashboard.toggle"
            />
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div
            key={`${topic1}-${topic2}-${timeRange}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PopularityChart
              topic1={topic1}
              topic2={topic2}
              timeRange={timeRange}
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Google Trends Embed */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="rounded-xl p-6 mb-5"
        style={{
          background: "oklch(0.135 0.032 243)",
          border: "1px solid oklch(0.25 0.048 243)",
        }}
      >
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp className="w-4 h-4" style={{ color: "#34D399" }} />
          <h2 className="text-base font-semibold" style={{ color: "#EAF0F8" }}>
            Live Google Trends Data
          </h2>
          <Badge
            className="text-[10px] px-2 py-0"
            style={{
              background: "oklch(0.79 0.19 162 / 0.15)",
              color: "#34D399",
              border: "1px solid oklch(0.79 0.19 162 / 0.3)",
            }}
          >
            LIVE
          </Badge>
        </div>
        <iframe
          src={googleTrendsUrl}
          width="100%"
          height="500"
          className="rounded-lg"
          style={{ border: "none", background: "white" }}
          title="Google Trends"
        />
      </motion.div>

      {/* Platform Breakdown */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35 }}
        className="rounded-xl p-6 mb-5"
        style={{ background: "white" }}
      >
        <h2
          className="text-base font-semibold mb-1"
          style={{ color: "#0B1220" }}
        >
          Platform Breakdown
        </h2>
        <p className="text-xs mb-4" style={{ color: "oklch(0.45 0.04 240)" }}>
          Relative buzz score per platform (0–100)
        </p>
        <PlatformChart topic1={topic1} topic2={topic2} />
      </motion.div>

      {/* Insights + News */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="grid grid-cols-2 gap-5 mb-8"
      >
        {/* Trending Insights */}
        <div className="rounded-xl p-5" style={{ background: "white" }}>
          <h2
            className="text-base font-semibold mb-3"
            style={{ color: "#0B1220" }}
          >
            Trending Insights
          </h2>
          <ul className="flex flex-col gap-2.5">
            {insights.map((insight) => (
              <li key={insight} className="flex items-start gap-2.5">
                <CheckCircle2
                  className="w-4 h-4 mt-0.5 shrink-0"
                  style={{ color: "#34D399" }}
                />
                <span
                  className="text-sm"
                  style={{ color: "oklch(0.3 0.04 240)" }}
                >
                  {insight}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* News Cards */}
        <div className="rounded-xl p-5" style={{ background: "white" }}>
          <h2
            className="text-base font-semibold mb-3"
            style={{ color: "#0B1220" }}
          >
            Recent News & Events
          </h2>
          <div className="flex flex-col gap-3">
            {NEWS_CARDS.map((card) => (
              <div
                key={card.title}
                className="rounded-lg p-3"
                style={{
                  background: "#F8FAFC",
                  border: "1px solid #E2E8F0",
                }}
              >
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p
                    className="text-xs font-semibold leading-snug"
                    style={{ color: "#0B1220" }}
                  >
                    {card.title}
                  </p>
                  <span
                    className="shrink-0 text-[10px] px-1.5 py-0.5 rounded font-medium"
                    style={{
                      background: "oklch(0.79 0.19 162 / 0.12)",
                      color: "#34D399",
                    }}
                  >
                    {card.tag}
                  </span>
                </div>
                <p
                  className="text-[11px] mb-1"
                  style={{ color: "oklch(0.45 0.04 240)" }}
                >
                  {card.snippet}
                </p>
                <div className="flex items-center gap-1">
                  <Clock
                    className="w-3 h-3"
                    style={{ color: "oklch(0.6 0.04 240)" }}
                  />
                  <span
                    className="text-[10px]"
                    style={{ color: "oklch(0.6 0.04 240)" }}
                  >
                    {card.date}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </>
  );
}

function Dashboard() {
  const [activeTab, setActiveTab] = useState<"trends" | "shopping">("trends");

  return (
    <div
      className="flex h-screen overflow-hidden"
      style={{ background: "oklch(0.12 0.028 243)" }}
    >
      <Sidebar
        onSelectComparison={(_t1, _t2) => {
          setActiveTab("trends");
        }}
      />

      <main className="ml-60 flex-1 overflow-y-auto" data-ocid="dashboard.page">
        <div className="max-w-5xl mx-auto px-8 py-8">
          {/* Main Tab Navigation */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-1 mb-8 p-1 rounded-xl w-fit"
            style={{
              background: "oklch(0.15 0.036 243)",
              border: "1px solid oklch(0.22 0.042 243)",
            }}
          >
            <button
              type="button"
              onClick={() => setActiveTab("trends")}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
              style={
                activeTab === "trends"
                  ? {
                      background: "oklch(0.79 0.19 162 / 0.15)",
                      color: "#34D399",
                      border: "1px solid oklch(0.79 0.19 162 / 0.3)",
                    }
                  : {
                      background: "transparent",
                      color: "oklch(0.55 0.035 240)",
                      border: "1px solid transparent",
                    }
              }
              data-ocid="nav.trends.tab"
            >
              <TrendingUp className="w-4 h-4" />
              Trends
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("shopping")}
              className="flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all"
              style={
                activeTab === "shopping"
                  ? {
                      background: "oklch(0.55 0.18 240 / 0.15)",
                      color: "#60A5FA",
                      border: "1px solid oklch(0.55 0.18 240 / 0.3)",
                    }
                  : {
                      background: "transparent",
                      color: "oklch(0.55 0.035 240)",
                      border: "1px solid transparent",
                    }
              }
              data-ocid="nav.shopping.tab"
            >
              <ShoppingBag className="w-4 h-4" />
              Shopping
            </button>
          </motion.div>

          {/* Tab Content */}
          <AnimatePresence mode="wait">
            {activeTab === "trends" ? (
              <motion.div
                key="trends"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.2 }}
              >
                <TrendsTab />
              </motion.div>
            ) : (
              <motion.div
                key="shopping"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.2 }}
              >
                <div className="mb-6">
                  <h1
                    className="text-3xl font-bold tracking-tight"
                    style={{ color: "#EAF0F8" }}
                  >
                    Find the Best Deals
                  </h1>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: "oklch(0.68 0.038 240)" }}
                  >
                    Search products, compare prices across platforms, and track
                    trending items.
                  </p>
                </div>
                <ShoppingTab />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Footer */}
          <footer className="text-center pb-6 mt-8">
            <p className="text-xs" style={{ color: "oklch(0.5 0.04 240)" }}>
              © {new Date().getFullYear()}. Built with ❤️ using{" "}
              <a
                href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
                style={{ color: "#34D399" }}
              >
                caffeine.ai
              </a>
            </p>
          </footer>
        </div>
      </main>
    </div>
  );
}

function TopicSelector({
  value,
  onChange,
  color,
  label,
  ocid,
}: {
  value: string;
  onChange: (v: string) => void;
  color: string;
  label: string;
  ocid: string;
}) {
  return (
    <div className="relative">
      <div
        className="absolute left-3 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full"
        style={{ background: color }}
      />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-8 pr-8 py-2.5 rounded-lg text-sm font-medium outline-none"
        style={{
          background: "oklch(0.15 0.036 243)",
          border: `1px solid ${color}40`,
          color: "#EAF0F8",
        }}
        placeholder={label}
        data-ocid={ocid}
      />
      <button
        type="button"
        onClick={() => onChange("")}
        className="absolute right-3 top-1/2 -translate-y-1/2 opacity-50 hover:opacity-100"
        style={{ color: "oklch(0.68 0.038 240)" }}
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}

function FilterGroup({
  options,
  value,
  onChange,
  ocid,
}: {
  options: string[];
  value: string;
  onChange: (v: string) => void;
  ocid: string;
}) {
  return (
    <div
      className="flex rounded-lg overflow-hidden"
      style={{ border: "1px solid oklch(0.25 0.048 243)" }}
    >
      {options.map((opt) => (
        <button
          type="button"
          key={opt}
          onClick={() => onChange(opt)}
          className="px-3 py-1 text-xs font-medium transition-colors"
          style={
            value === opt
              ? { background: "oklch(0.79 0.19 162 / 0.2)", color: "#34D399" }
              : { background: "transparent", color: "oklch(0.68 0.038 240)" }
          }
          data-ocid={ocid}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Dashboard />
      <Toaster />
    </QueryClientProvider>
  );
}
