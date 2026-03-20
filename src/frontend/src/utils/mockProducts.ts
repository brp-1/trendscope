export interface MockProduct {
  id: string;
  name: string;
  platform: "Amazon" | "Walmart" | "eBay" | "Best Buy";
  price: number;
  rating: number;
  reviewCount: number;
  badge?: string;
  description: string;
}

const PLATFORMS = ["Amazon", "Walmart", "eBay", "Best Buy"] as const;

// Simple deterministic seeded hash from a string
function seededRandom(seed: string, index: number): number {
  let hash = 0;
  const str = seed + index;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash |= 0;
  }
  return Math.abs(hash) / 2147483647;
}

function seededInt(
  seed: string,
  index: number,
  min: number,
  max: number,
): number {
  return Math.floor(seededRandom(seed, index) * (max - min + 1)) + min;
}

const NAME_PREFIXES = [
  "",
  "Pro",
  "Ultra",
  "Elite",
  "Max",
  "Plus",
  "Smart",
  "Premium",
];
const NAME_SUFFIXES = [
  "2026",
  "Edition",
  "Series X",
  "V2",
  "Deluxe",
  "Advanced",
];
const BADGES = [
  "Best Seller",
  "Top Rated",
  "Deal of the Day",
  "Editor's Choice",
  "",
  "",
  "",
];
const DESCRIPTIONS = [
  "High-performance design with cutting-edge technology for everyday use.",
  "Engineered for reliability and comfort with premium build quality.",
  "Compact and powerful, perfect for home and office use.",
  "Award-winning design with exceptional value for money.",
  "Latest model featuring advanced specs and improved performance.",
];

export function generateMockProducts(query: string): MockProduct[] {
  const q = query.trim() || "Product";
  const capitalized = q
    .split(" ")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1).toLowerCase())
    .join(" ");

  const products: MockProduct[] = [];

  for (let i = 0; i < 9; i++) {
    const platform = PLATFORMS[i % PLATFORMS.length];
    const prefix =
      NAME_PREFIXES[seededInt(q, i * 3, 0, NAME_PREFIXES.length - 1)];
    const suffix =
      NAME_SUFFIXES[seededInt(q, i * 3 + 1, 0, NAME_SUFFIXES.length - 1)];

    const nameParts = [capitalized];
    if (prefix) nameParts.unshift(prefix);
    if (suffix) nameParts.push(suffix);
    const name = nameParts.join(" ");

    const priceBase =
      platform === "eBay"
        ? 15
        : platform === "Walmart"
          ? 20
          : platform === "Best Buy"
            ? 30
            : 25;
    const price = priceBase + seededInt(q, i * 7 + 2, 0, 150) + 0.99;
    const rating = seededInt(q, i * 5 + 3, 30, 50) / 10;
    const reviewCount = seededInt(q, i * 11 + 4, 120, 9800);
    const badge = BADGES[seededInt(q, i * 13 + 5, 0, BADGES.length - 1)];
    const desc =
      DESCRIPTIONS[seededInt(q, i * 7 + 6, 0, DESCRIPTIONS.length - 1)];

    products.push({
      id: `${q.replace(/\s+/g, "-").toLowerCase()}-${i}`,
      name,
      platform,
      price,
      rating,
      reviewCount,
      badge: badge || undefined,
      description: desc,
    });
  }

  return products;
}

export function getPriceComparison(query: string) {
  const products = generateMockProducts(query);
  const platformBest: Record<string, MockProduct> = {};
  for (const p of products) {
    if (!platformBest[p.platform] || p.price < platformBest[p.platform].price) {
      platformBest[p.platform] = p;
    }
  }
  const rows = Object.values(platformBest).sort((a, b) => a.price - b.price);
  return rows;
}

export function getTrendingScore(query: string): number {
  const q = query.trim();
  let hash = 0;
  for (let i = 0; i < q.length; i++) {
    hash = (hash << 5) - hash + q.charCodeAt(i);
    hash |= 0;
  }
  return 40 + (Math.abs(hash) % 55);
}
