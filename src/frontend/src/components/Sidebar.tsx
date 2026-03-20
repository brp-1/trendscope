import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useSavedComparisons } from "@/hooks/useQueries";
import { BarChart2, BookmarkIcon, Home, TrendingUp, Zap } from "lucide-react";
import { motion } from "motion/react";

interface SidebarProps {
  onSelectComparison: (t1: string, t2: string) => void;
}

export function Sidebar({ onSelectComparison }: SidebarProps) {
  const { data: savedComparisons } = useSavedComparisons();

  return (
    <aside
      className="fixed left-0 top-0 h-screen w-60 flex flex-col z-50"
      style={{
        background: "oklch(0.14 0.032 243)",
        borderRight: "1px solid oklch(0.25 0.048 243)",
      }}
      data-ocid="sidebar.panel"
    >
      {/* Brand */}
      <div
        className="flex items-center gap-2.5 px-5 py-5 border-b"
        style={{ borderColor: "oklch(0.25 0.048 243)" }}
      >
        <div
          className="w-8 h-8 rounded-lg flex items-center justify-center"
          style={{ background: "oklch(0.79 0.19 162 / 0.15)" }}
        >
          <TrendingUp className="w-4 h-4" style={{ color: "#34D399" }} />
        </div>
        <span
          className="text-base font-bold tracking-tight"
          style={{ color: "#EAF0F8" }}
        >
          TrendScope
        </span>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 px-3 py-4">
        <NavItem icon={<Home className="w-4 h-4" />} label="Dashboard" active />
        <NavItem icon={<BarChart2 className="w-4 h-4" />} label="Analytics" />
        <NavItem
          icon={<TrendingUp className="w-4 h-4" />}
          label="Trending Now"
        />
        <NavItem icon={<Zap className="w-4 h-4" />} label="Insights" />
      </nav>

      {/* Saved Comparisons */}
      <div className="px-3 flex-1 overflow-hidden">
        <div className="flex items-center gap-2 px-2 py-2">
          <BookmarkIcon
            className="w-3.5 h-3.5"
            style={{ color: "oklch(0.68 0.038 240)" }}
          />
          <span
            className="text-xs font-semibold uppercase tracking-wider"
            style={{ color: "oklch(0.68 0.038 240)" }}
          >
            Saved Comparisons
          </span>
        </div>
        <ScrollArea className="h-32">
          {savedComparisons && savedComparisons.length > 0 ? (
            savedComparisons.map((c, i) => (
              <motion.button
                type="button"
                key={`${c.topic1}-${c.topic2}-${i}`}
                whileHover={{ x: 4 }}
                onClick={() => onSelectComparison(c.topic1, c.topic2)}
                className="w-full text-left px-2 py-1.5 rounded text-xs transition-colors hover:bg-white/5"
                style={{ color: "oklch(0.68 0.038 240)" }}
                data-ocid={`sidebar.item.${i + 1}`}
              >
                <span style={{ color: "#34D399" }}>{c.topic1}</span>
                <span
                  className="mx-1"
                  style={{ color: "oklch(0.5 0.038 240)" }}
                >
                  vs
                </span>
                <span style={{ color: "#60A5FA" }}>{c.topic2}</span>
              </motion.button>
            ))
          ) : (
            <p
              className="px-2 py-1 text-xs"
              style={{ color: "oklch(0.5 0.038 240)" }}
            >
              No saved comparisons yet
            </p>
          )}
        </ScrollArea>
      </div>

      {/* User Profile */}
      <div
        className="px-4 py-4 border-t"
        style={{ borderColor: "oklch(0.25 0.048 243)" }}
      >
        <div className="flex items-center gap-3">
          <Avatar className="w-8 h-8">
            <AvatarFallback
              style={{
                background: "oklch(0.79 0.19 162 / 0.2)",
                color: "#34D399",
                fontSize: "12px",
              }}
            >
              TS
            </AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span
              className="text-xs font-semibold"
              style={{ color: "#EAF0F8" }}
            >
              Analyst Pro
            </span>
            <span
              className="text-[10px]"
              style={{ color: "oklch(0.68 0.038 240)" }}
            >
              Premium Plan
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}

function NavItem({
  icon,
  label,
  active,
}: { icon: React.ReactNode; label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium w-full text-left transition-all"
      style={
        active
          ? {
              background: "oklch(0.79 0.19 162 / 0.12)",
              color: "#34D399",
              border: "1px solid oklch(0.79 0.19 162 / 0.25)",
            }
          : { color: "oklch(0.68 0.038 240)" }
      }
      data-ocid="sidebar.link"
    >
      {icon}
      {label}
    </button>
  );
}
