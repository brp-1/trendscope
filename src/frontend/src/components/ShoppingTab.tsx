import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  useProductSuggestions,
  useRemoveProduct,
  useSaveProduct,
  useSavedProducts,
} from "@/hooks/useQueries";
import type { MockProduct } from "@/utils/mockProducts";
import {
  generateMockProducts,
  getPriceComparison,
  getTrendingScore,
} from "@/utils/mockProducts";
import {
  Bookmark,
  BookmarkCheck,
  ExternalLink,
  Loader2,
  Search,
  ShoppingBag,
  ShoppingCart,
  Star,
  Trash2,
  TrendingDown,
  TrendingUp,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";

const DEFAULT_SUGGESTIONS = [
  "Wireless Earbuds",
  "Standing Desk",
  "Air Fryer",
  "Gaming Headset",
  "Robot Vacuum",
  "Mechanical Keyboard",
  "Smart Watch",
  "Portable Charger",
  "Desk Lamp",
  "Yoga Mat",
];

const PLATFORM_COLORS: Record<
  string,
  { bg: string; text: string; border: string }
> = {
  Amazon: {
    bg: "oklch(0.7 0.18 60 / 0.15)",
    text: "#FB923C",
    border: "oklch(0.7 0.18 60 / 0.35)",
  },
  Walmart: {
    bg: "oklch(0.55 0.18 240 / 0.15)",
    text: "#60A5FA",
    border: "oklch(0.55 0.18 240 / 0.35)",
  },
  eBay: {
    bg: "oklch(0.5 0.22 25 / 0.15)",
    text: "#F87171",
    border: "oklch(0.5 0.22 25 / 0.35)",
  },
  "Best Buy": {
    bg: "oklch(0.85 0.18 100 / 0.15)",
    text: "#FBBF24",
    border: "oklch(0.85 0.18 100 / 0.35)",
  },
};

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-current" style={{ color: "#FBBF24" }} />
      <span className="text-xs font-semibold" style={{ color: "#FBBF24" }}>
        {rating.toFixed(1)}
      </span>
    </span>
  );
}

function PlatformBadge({ platform }: { platform: string }) {
  const c = PLATFORM_COLORS[platform] || {
    bg: "oklch(0.3 0.04 240)",
    text: "#CBD5E1",
    border: "oklch(0.3 0.04 240)",
  };
  return (
    <span
      className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide"
      style={{
        background: c.bg,
        color: c.text,
        border: `1px solid ${c.border}`,
      }}
    >
      {platform}
    </span>
  );
}

function ProductCard({
  product,
  savedIds,
  onSave,
  isSaving,
  index,
}: {
  product: MockProduct;
  savedIds: Set<string>;
  onSave: (p: MockProduct) => void;
  isSaving: boolean;
  index: number;
}) {
  const isSaved = savedIds.has(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-xl p-4 flex flex-col gap-3 group relative"
      style={{
        background: "oklch(0.155 0.034 243)",
        border: "1px solid oklch(0.25 0.048 243)",
      }}
      data-ocid={`products.item.${index + 1}`}
    >
      {product.badge && (
        <span
          className="absolute top-3 right-3 text-[9px] font-bold px-1.5 py-0.5 rounded"
          style={{ background: "oklch(0.79 0.19 162 / 0.2)", color: "#34D399" }}
        >
          {product.badge}
        </span>
      )}

      {/* Icon placeholder */}
      <div
        className="w-full h-24 rounded-lg flex items-center justify-center"
        style={{ background: "oklch(0.18 0.038 243)" }}
      >
        <ShoppingBag
          className="w-10 h-10"
          style={{ color: "oklch(0.4 0.06 243)" }}
        />
      </div>

      <div className="flex-1 flex flex-col gap-1.5">
        <p
          className="text-sm font-semibold leading-snug"
          style={{ color: "#EAF0F8" }}
        >
          {product.name}
        </p>
        <p
          className="text-xs leading-relaxed"
          style={{ color: "oklch(0.55 0.035 240)" }}
        >
          {product.description}
        </p>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        <PlatformBadge platform={product.platform} />
        <StarRating rating={product.rating} />
        <span
          className="text-[11px]"
          style={{ color: "oklch(0.55 0.035 240)" }}
        >
          ({product.reviewCount.toLocaleString()})
        </span>
      </div>

      <div className="flex items-center justify-between">
        <span className="text-lg font-bold" style={{ color: "#34D399" }}>
          ${product.price.toFixed(2)}
        </span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSave(product)}
            disabled={isSaving || isSaved}
            className="p-1.5 rounded-lg transition-all hover:scale-110"
            style={{
              background: isSaved
                ? "oklch(0.79 0.19 162 / 0.15)"
                : "oklch(0.18 0.038 243)",
              border: isSaved
                ? "1px solid oklch(0.79 0.19 162 / 0.3)"
                : "1px solid oklch(0.25 0.048 243)",
              color: isSaved ? "#34D399" : "oklch(0.55 0.035 240)",
            }}
            data-ocid={`products.toggle.${index + 1}`}
          >
            {isSaved ? (
              <BookmarkCheck className="w-3.5 h-3.5" />
            ) : (
              <Bookmark className="w-3.5 h-3.5" />
            )}
          </button>
          <button
            type="button"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all hover:scale-105"
            style={{
              background: "oklch(0.55 0.18 240 / 0.15)",
              border: "1px solid oklch(0.55 0.18 240 / 0.3)",
              color: "#60A5FA",
            }}
            data-ocid={`products.button.${index + 1}`}
          >
            <ExternalLink className="w-3 h-3" />
            View Deal
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function TrendingScoreSection({ query }: { query: string }) {
  const score = useMemo(() => getTrendingScore(query), [query]);
  const isHot = score >= 65;
  const label =
    score >= 80
      ? "🔥 Very Hot"
      : score >= 65
        ? "📈 Trending"
        : score >= 45
          ? "📊 Steady"
          : "❄️ Cooling Down";
  const barColor =
    score >= 65 ? "#34D399" : score >= 45 ? "#FBBF24" : "#60A5FA";

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-xl p-5"
      style={{
        background: "oklch(0.155 0.034 243)",
        border: "1px solid oklch(0.25 0.048 243)",
      }}
      data-ocid="trending_score.card"
    >
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          {isHot ? (
            <TrendingUp className="w-4 h-4" style={{ color: "#34D399" }} />
          ) : (
            <TrendingDown className="w-4 h-4" style={{ color: "#60A5FA" }} />
          )}
          <h3 className="text-sm font-semibold" style={{ color: "#EAF0F8" }}>
            Product Trend Score
          </h3>
        </div>
        <span
          className="text-xs font-bold px-2.5 py-1 rounded-full"
          style={{
            background: isHot
              ? "oklch(0.79 0.19 162 / 0.15)"
              : "oklch(0.55 0.18 240 / 0.12)",
            color: isHot ? "#34D399" : "#60A5FA",
            border: isHot
              ? "1px solid oklch(0.79 0.19 162 / 0.3)"
              : "1px solid oklch(0.55 0.18 240 / 0.25)",
          }}
        >
          {label}
        </span>
      </div>
      <div className="flex items-end gap-4">
        <span
          className="text-4xl font-bold tabular-nums"
          style={{ color: barColor }}
        >
          {score}
        </span>
        <span
          className="text-sm mb-1"
          style={{ color: "oklch(0.55 0.035 240)" }}
        >
          / 100
        </span>
        <div className="flex-1 mb-2">
          <div
            className="h-2.5 rounded-full overflow-hidden"
            style={{ background: "oklch(0.18 0.038 243)" }}
          >
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${score}%` }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="h-full rounded-full"
              style={{ background: barColor }}
            />
          </div>
          <p
            className="text-xs mt-1.5"
            style={{ color: "oklch(0.55 0.035 240)" }}
          >
            Based on current search volume, social buzz, and purchase intent
            signals.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

function PriceComparisonTable({ query }: { query: string }) {
  const rows = useMemo(() => getPriceComparison(query), [query]);
  const cheapest = rows[0];

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="rounded-xl overflow-hidden"
      style={{ border: "1px solid oklch(0.25 0.048 243)" }}
      data-ocid="price_comparison.table"
    >
      <div
        className="px-5 py-3.5 flex items-center gap-2"
        style={{
          background: "oklch(0.155 0.034 243)",
          borderBottom: "1px solid oklch(0.25 0.048 243)",
        }}
      >
        <ShoppingCart className="w-4 h-4" style={{ color: "#60A5FA" }} />
        <h3 className="text-sm font-semibold" style={{ color: "#EAF0F8" }}>
          Price Comparison Across Platforms
        </h3>
      </div>
      <Table>
        <TableHeader>
          <TableRow
            style={{
              background: "oklch(0.145 0.033 243)",
              borderBottom: "1px solid oklch(0.22 0.042 243)",
            }}
          >
            <TableHead style={{ color: "oklch(0.55 0.035 240)" }}>
              Platform
            </TableHead>
            <TableHead style={{ color: "oklch(0.55 0.035 240)" }}>
              Product
            </TableHead>
            <TableHead style={{ color: "oklch(0.55 0.035 240)" }}>
              Rating
            </TableHead>
            <TableHead style={{ color: "oklch(0.55 0.035 240)" }}>
              Price
            </TableHead>
            <TableHead style={{ color: "oklch(0.55 0.035 240)" }}>
              Deal
            </TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((row, i) => {
            const isBest = cheapest && row.id === cheapest.id;
            return (
              <TableRow
                key={row.id}
                style={{
                  background: isBest
                    ? "oklch(0.79 0.19 162 / 0.05)"
                    : i % 2 === 0
                      ? "oklch(0.155 0.034 243)"
                      : "oklch(0.145 0.033 243)",
                  borderBottom: "1px solid oklch(0.2 0.04 243)",
                }}
                data-ocid={`price_comparison.row.${i + 1}`}
              >
                <TableCell>
                  <PlatformBadge platform={row.platform} />
                </TableCell>
                <TableCell
                  className="text-sm"
                  style={{ color: "#EAF0F8", maxWidth: "200px" }}
                >
                  <span className="line-clamp-1">{row.name}</span>
                </TableCell>
                <TableCell>
                  <StarRating rating={row.rating} />
                </TableCell>
                <TableCell
                  className="font-bold"
                  style={{ color: isBest ? "#34D399" : "#EAF0F8" }}
                >
                  ${row.price.toFixed(2)}
                </TableCell>
                <TableCell>
                  {isBest && (
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        background: "oklch(0.79 0.19 162 / 0.2)",
                        color: "#34D399",
                        border: "1px solid oklch(0.79 0.19 162 / 0.4)",
                      }}
                    >
                      BEST DEAL
                    </span>
                  )}
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </motion.div>
  );
}

function SavedProductsPanel() {
  const { data: saved, isLoading } = useSavedProducts();
  const { mutate: removeProduct, isPending: isRemoving } = useRemoveProduct();

  const handleRemove = (id: string, name: string) => {
    removeProduct(id, {
      onSuccess: () => toast.success(`Removed "${name}" from saved`),
      onError: () => toast.error("Failed to remove product"),
    });
  };

  if (isLoading) {
    return (
      <div
        className="flex items-center justify-center py-16"
        data-ocid="saved_products.loading_state"
      >
        <Loader2
          className="w-6 h-6 animate-spin"
          style={{ color: "#34D399" }}
        />
      </div>
    );
  }

  if (!saved || saved.length === 0) {
    return (
      <div
        className="flex flex-col items-center gap-3 py-16"
        data-ocid="saved_products.empty_state"
      >
        <Bookmark
          className="w-10 h-10"
          style={{ color: "oklch(0.35 0.045 243)" }}
        />
        <p className="text-sm" style={{ color: "oklch(0.55 0.035 240)" }}>
          No saved products yet. Browse and bookmark items you like.
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3" data-ocid="saved_products.list">
      {saved.map((product, i) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
          className="flex items-center gap-4 rounded-xl px-4 py-3"
          style={{
            background: "oklch(0.155 0.034 243)",
            border: "1px solid oklch(0.25 0.048 243)",
          }}
          data-ocid={`saved_products.item.${i + 1}`}
        >
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "oklch(0.18 0.038 243)" }}
          >
            <ShoppingBag
              className="w-5 h-5"
              style={{ color: "oklch(0.4 0.06 243)" }}
            />
          </div>
          <div className="flex-1 min-w-0">
            <p
              className="text-sm font-semibold truncate"
              style={{ color: "#EAF0F8" }}
            >
              {product.name}
            </p>
            <div className="flex items-center gap-2 mt-0.5">
              <PlatformBadge platform={product.platform} />
              <span className="text-xs font-bold" style={{ color: "#34D399" }}>
                {product.price}
              </span>
              <StarRating rating={product.rating} />
            </div>
          </div>
          <button
            type="button"
            onClick={() => handleRemove(product.id, product.name)}
            disabled={isRemoving}
            className="p-1.5 rounded-lg transition-all hover:scale-110"
            style={{
              background: "oklch(0.5 0.22 25 / 0.12)",
              border: "1px solid oklch(0.5 0.22 25 / 0.25)",
              color: "#F87171",
            }}
            data-ocid={`saved_products.delete_button.${i + 1}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </motion.div>
      ))}
    </div>
  );
}

export function ShoppingTab() {
  const [query, setQuery] = useState("Wireless Earbuds");
  const [searchInput, setSearchInput] = useState("Wireless Earbuds");
  const [activePanel, setActivePanel] = useState<"browse" | "saved">("browse");

  const { data: backendSuggestions } = useProductSuggestions();
  const suggestions =
    backendSuggestions && backendSuggestions.length > 0
      ? backendSuggestions
      : DEFAULT_SUGGESTIONS;

  const products = useMemo(() => generateMockProducts(query), [query]);

  const { data: saved } = useSavedProducts();
  const savedIds = useMemo(
    () => new Set((saved || []).map((p) => p.id)),
    [saved],
  );

  const { mutate: saveProduct, isPending: isSaving } = useSaveProduct();

  const handleSearch = () => {
    const trimmed = searchInput.trim();
    if (trimmed) setQuery(trimmed);
  };

  const handleSaveProduct = (product: MockProduct) => {
    if (savedIds.has(product.id)) return;
    saveProduct(
      {
        id: product.id,
        name: product.name,
        platform: product.platform,
        price: `$${product.price.toFixed(2)}`,
        rating: product.rating,
        imageUrl: "",
        productUrl: "",
      },
      {
        onSuccess: () => toast.success(`Saved "${product.name}" to wishlist`),
        onError: () => toast.error("Failed to save product"),
      },
    );
  };

  return (
    <div data-ocid="shopping.page">
      {/* Sub-tab bar */}
      <div className="flex items-center gap-1 mb-6">
        {(["browse", "saved"] as const).map((panel) => (
          <button
            key={panel}
            type="button"
            onClick={() => setActivePanel(panel)}
            className="px-4 py-1.5 rounded-full text-xs font-semibold transition-all capitalize"
            style={
              activePanel === panel
                ? {
                    background: "oklch(0.55 0.18 240 / 0.15)",
                    color: "#60A5FA",
                    border: "1px solid oklch(0.55 0.18 240 / 0.3)",
                  }
                : {
                    background: "transparent",
                    color: "oklch(0.55 0.035 240)",
                    border: "1px solid oklch(0.25 0.048 243)",
                  }
            }
            data-ocid={`shopping.${panel}.tab`}
          >
            {panel === "saved"
              ? `Saved (${(saved || []).length})`
              : "Browse Products"}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activePanel === "browse" ? (
          <motion.div
            key="browse"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Search bar */}
            <div className="flex gap-3 mb-4">
              <div className="relative flex-1">
                <Search
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4"
                  style={{ color: "oklch(0.55 0.035 240)" }}
                />
                <input
                  type="text"
                  placeholder="Search for a product, brand, or item..."
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="w-full pl-11 pr-4 py-3 rounded-xl text-sm outline-none transition-all"
                  style={{
                    background: "oklch(0.155 0.034 243)",
                    border: "1px solid oklch(0.25 0.048 243)",
                    color: "#EAF0F8",
                  }}
                  data-ocid="shopping.search_input"
                />
              </div>
              <Button
                onClick={handleSearch}
                className="px-5 py-3 rounded-xl text-sm font-semibold"
                style={{
                  background: "oklch(0.55 0.18 240 / 0.2)",
                  color: "#60A5FA",
                  border: "1px solid oklch(0.55 0.18 240 / 0.35)",
                }}
                data-ocid="shopping.primary_button"
              >
                Search
              </Button>
            </div>

            {/* Suggestion chips */}
            <div className="flex flex-wrap gap-2 mb-6">
              {suggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setSearchInput(chip);
                    setQuery(chip);
                  }}
                  className="px-3 py-1.5 rounded-full text-xs font-medium transition-all hover:scale-105"
                  style={{
                    background:
                      chip === query
                        ? "oklch(0.55 0.18 240 / 0.15)"
                        : "oklch(0.155 0.034 243)",
                    border:
                      chip === query
                        ? "1px solid oklch(0.55 0.18 240 / 0.4)"
                        : "1px solid oklch(0.25 0.048 243)",
                    color: chip === query ? "#60A5FA" : "oklch(0.55 0.035 240)",
                  }}
                  data-ocid="shopping.tab"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Trending score */}
            <div className="mb-5">
              <TrendingScoreSection query={query} />
            </div>

            {/* Results heading */}
            <div className="flex items-center justify-between mb-4">
              <h2
                className="text-base font-semibold"
                style={{ color: "#EAF0F8" }}
              >
                Results for &ldquo;
                <span style={{ color: "#60A5FA" }}>{query}</span>&rdquo;
              </h2>
              <Badge
                className="text-[10px]"
                style={{
                  background: "oklch(0.155 0.034 243)",
                  color: "oklch(0.55 0.035 240)",
                  border: "1px solid oklch(0.25 0.048 243)",
                }}
              >
                {products.length} products found
              </Badge>
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {products.map((product, i) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  savedIds={savedIds}
                  onSave={handleSaveProduct}
                  isSaving={isSaving}
                  index={i}
                />
              ))}
            </div>

            {/* Price comparison */}
            <div className="mb-8">
              <PriceComparisonTable query={query} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="saved"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <h2
              className="text-base font-semibold mb-4"
              style={{ color: "#EAF0F8" }}
            >
              Saved Products
            </h2>
            <SavedProductsPanel />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
