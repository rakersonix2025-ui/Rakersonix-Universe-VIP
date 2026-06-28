export type SubscriptionTier = {
  id: string;
  emoji: string;
  name: string;
  price: number;
  period: string;
  color: string;
  description: string;
  features: string[];
  commission: number;
  badge: string;
  popular?: boolean;
  founderOnly?: boolean;
};

export type Creator = {
  id: string;
  name: string;
  handle: string;
  tier: string;
  tierColor: string;
  totalSales: number;
  monthlyRevenue: number;
  followers: number;
  growthPercent: number;
  itemsSold: number;
  category: string;
  verified: boolean;
};

export type MarketplaceCategory = {
  id: string;
  name: string;
  icon: string;
  color: string;
  totalItems: number;
  activeListings: number;
  totalRevenue: number;
  monthlyRevenue: number;
  avgPrice: number;
  topSeller: string;
};

export type RevenueData = {
  daily: number;
  yesterday: number;
  monthly: number;
  lastMonth: number;
  yearly: number;
  lastYear: number;
  totalEver: number;
  platformCut: number;
  creatorCut: number;
  activeSubscriptions: number;
  marketplaceSales: number;
  promotionRevenue: number;
};

export type PayoutRequest = {
  id: string;
  creator: string;
  amount: number;
  method: "PayPal" | "Stripe" | "Bank Transfer";
  status: "Pending" | "Processing" | "Completed" | "Failed";
  requestedAt: string;
  tier: string;
  tierColor: string;
};

export type PromotionSlot = {
  id: string;
  type: string;
  icon: string;
  price: number;
  duration: string;
  active: number;
  revenue: number;
  color: string;
};

export type RevenueSource = {
  name: string;
  amount: number;
  percent: number;
  color: string;
  icon: string;
};

export const SUBSCRIPTION_TIERS: SubscriptionTier[] = [
  {
    id: "free",
    emoji: "🆓",
    name: "FREE",
    price: 0,
    period: "zawsze",
    color: "#6b7280",
    description: "Dla nowych użytkowników",
    commission: 10,
    badge: "—",
    features: [
      "Feed",
      "Communities",
      "Messenger",
      "Talent Forge",
      "Marketplace (przeglądanie)",
      "1 GB miejsca",
      "30 uploadów miesięcznie",
    ],
  },
  {
    id: "pro",
    emoji: "⭐",
    name: "PRO",
    price: 4.99,
    period: "miesiąc",
    color: "#00d4ff",
    description: "Najpopularniejszy plan",
    commission: 7,
    badge: "⭐ PRO",
    popular: true,
    features: [
      "25 GB miejsca",
      "Nielimitowane posty",
      "Nielimitowane relacje",
      "Planowanie postów",
      "Zaawansowane statystyki",
      "Własny baner profilu",
      "Własne kolory profilu",
      "Profil bez reklam",
      "Odznaka PRO",
    ],
  },
  {
    id: "creator_plus",
    emoji: "💎",
    name: "CREATOR+",
    price: 9.99,
    period: "miesiąc",
    color: "#06b6d4",
    description: "Dla muzyków, grafików i twórców",
    commission: 5,
    badge: "💎 Creator+",
    features: [
      "150 GB miejsca",
      "Weryfikacja twórcy",
      "Sklep twórcy",
      "Sprzedaż muzyki",
      "Sprzedaż grafik",
      "Sprzedaż zdjęć",
      "Portfolio Premium",
      "Priorytet Talent Forge",
      "Statystyki sprzedaży",
      "Creator Badge",
    ],
  },
  {
    id: "elite",
    emoji: "👑",
    name: "ELITE",
    price: 19.99,
    period: "miesiąc",
    color: "#f59e0b",
    description: "Dla profesjonalnych twórców",
    commission: 3,
    badge: "👑 Elite",
    features: [
      "1 TB miejsca",
      "Priorytet w wyszukiwarce",
      "Priorytet Marketplace",
      "Zaawansowane AI Analytics",
      "Ekskluzywne motywy",
      "Wyróżnienie na platformie",
      "Wcześniejszy dostęp do nowości",
      "Elite Badge",
    ],
  },
  {
    id: "business",
    emoji: "🏢",
    name: "BUSINESS",
    price: 39.99,
    period: "miesiąc",
    color: "#8b5cf6",
    description: "Dla marek i firm",
    commission: 2,
    badge: "🏢 Business",
    features: [
      "5 TB miejsca",
      "10 członków zespołu",
      "Zweryfikowana firma",
      "Reklamy sponsorowane",
      "Narzędzia marketingowe",
      "API Access",
      "Raporty biznesowe",
      "Business Badge",
    ],
  },
  {
    id: "legend",
    emoji: "🌌",
    name: "LEGEND",
    price: 79.99,
    period: "miesiąc",
    color: "#e879f9",
    description: "Najwyższy pakiet",
    commission: 1,
    badge: "🌌 Legend",
    features: [
      "Nielimitowana przestrzeń",
      "Nielimitowane uploady",
      "Nielimitowane produkty Marketplace",
      "VIP Support",
      "Global Creator Spotlight",
      "Priorytet wszędzie",
      "Legend Badge",
    ],
  },
  {
    id: "founder",
    emoji: "👑",
    name: "FOUNDER",
    price: 0,
    period: "dożywotnie",
    color: "#f59e0b",
    description: "Tylko dla właściciela",
    commission: 0,
    badge: "👑 Founder Crown",
    founderOnly: true,
    features: [
      "Wszystkie pakiety odblokowane",
      "Pełny Admin Panel",
      "Pełny Marketplace",
      "Pełna analityka",
      "0% prowizji",
      "Wszystkie przyszłe funkcje",
      "Founder Crown Badge",
    ],
  },
];

export type OwnerBalance = {
  total: number;
  sales: number;
  donations: number;
  investors: number;
  general: number;
  pendingWithdrawal: number;
  lastWithdrawal: number;
  lastWithdrawalDate: string;
  currency: string;
};

export type BalanceTransaction = {
  id: string;
  type: "sale" | "donation" | "investor" | "withdrawal" | "refund" | "fee";
  description: string;
  amount: number;
  date: string;
  status: "completed" | "pending" | "processing";
  from?: string;
};

export const OWNER_BALANCE: OwnerBalance = {
  total: 284750.48,
  sales: 198340.20,
  donations: 42180.00,
  investors: 38900.00,
  general: 5330.28,
  pendingWithdrawal: 12400.00,
  lastWithdrawal: 8500.00,
  lastWithdrawalDate: "2026-06-15",
  currency: "EUR",
};

export const BALANCE_TRANSACTIONS: BalanceTransaction[] = [
  { id: "t1", type: "sale", description: "Sprzedaż: Galactic UI Kit 2025", amount: 49.99, date: "2026-06-28 14:22", status: "completed", from: "StarForge Studio" },
  { id: "t2", type: "donation", description: "Datek od obserwatora", amount: 250.00, date: "2026-06-28 12:05", status: "completed", from: "anonymous" },
  { id: "t3", type: "investor", description: "Finansowanie — Runda A", amount: 5000.00, date: "2026-06-27 09:00", status: "completed", from: "NovaTech Ventures" },
  { id: "t4", type: "sale", description: "Sprzedaż: Nebula Warrior Series", amount: 29.99, date: "2026-06-27 18:44", status: "completed", from: "NovaStar_Art" },
  { id: "t5", type: "withdrawal", description: "Wypłata na PayPal", amount: -2000.00, date: "2026-06-26 10:30", status: "completed", from: "System" },
  { id: "t6", type: "sale", description: "Subskrypcja PRO × 48", amount: 239.52, date: "2026-06-26 00:01", status: "completed", from: "System" },
  { id: "t7", type: "donation", description: "Datek — kampania społecznościowa", amount: 1200.00, date: "2026-06-25 16:18", status: "completed", from: "CosmoFund" },
  { id: "t8", type: "investor", description: "Finansowanie od inwestora prywatnego", amount: 15000.00, date: "2026-06-24 11:00", status: "completed", from: "Galaxy Capital" },
  { id: "t9", type: "fee", description: "Opłata transakcyjna (0.3%)", amount: -45.50, date: "2026-06-24 11:01", status: "completed", from: "System" },
  { id: "t10", type: "sale", description: "Sprzedaż: Cosmic Drone Pack", amount: 39.99, date: "2026-06-23 21:10", status: "completed", from: "VexorArt" },
];

export const CREATORS: Creator[] = [
  {
    id: "c0",
    name: "Rakersonix",
    handle: "@rakersonix",
    tier: "FOUNDER",
    tierColor: "#f59e0b",
    totalSales: 998750,
    monthlyRevenue: 47820,
    followers: 2400000,
    growthPercent: 127.4,
    itemsSold: 34560,
    category: "Wszystko",
    verified: true,
  },
  {
    id: "c1",
    name: "Astraea Nova",
    handle: "@astraea_nova",
    tier: "LEGEND",
    tierColor: "#e879f9",
    totalSales: 184750,
    monthlyRevenue: 12340,
    followers: 487000,
    growthPercent: 34.2,
    itemsSold: 8923,
    category: "Muzyka",
    verified: true,
  },
  {
    id: "c2",
    name: "Vortex Digital",
    handle: "@vortex_digital",
    tier: "ELITE",
    tierColor: "#f59e0b",
    totalSales: 137200,
    monthlyRevenue: 8900,
    followers: 312000,
    growthPercent: 21.5,
    itemsSold: 6410,
    category: "Grafiki",
    verified: true,
  },
  {
    id: "c3",
    name: "Rakus Photography",
    handle: "@rakus_photo",
    tier: "CREATOR+",
    tierColor: "#06b6d4",
    totalSales: 89400,
    monthlyRevenue: 5670,
    followers: 198000,
    growthPercent: 67.8,
    itemsSold: 4234,
    category: "Zdjęcia",
    verified: true,
  },
  {
    id: "c4",
    name: "NexArt Studio",
    handle: "@nexart",
    tier: "BUSINESS",
    tierColor: "#8b5cf6",
    totalSales: 234100,
    monthlyRevenue: 18200,
    followers: 95000,
    growthPercent: 12.3,
    itemsSold: 1290,
    category: "Dzieła sztuki",
    verified: true,
  },
  {
    id: "c5",
    name: "CyberBeats",
    handle: "@cyberbeats_rx",
    tier: "CREATOR+",
    tierColor: "#06b6d4",
    totalSales: 56700,
    monthlyRevenue: 4100,
    followers: 89000,
    growthPercent: 89.4,
    itemsSold: 3780,
    category: "Muzyka",
    verified: false,
  },
];

export const MARKETPLACE_CATEGORIES: MarketplaceCategory[] = [
  {
    id: "music",
    name: "Muzyka",
    icon: "music",
    color: "#9333ea",
    totalItems: 12847,
    activeListings: 9423,
    totalRevenue: 487230,
    monthlyRevenue: 34560,
    avgPrice: 3.99,
    topSeller: "Astraea Nova",
  },
  {
    id: "graphics",
    name: "Grafiki",
    icon: "image",
    color: "#00d4ff",
    totalItems: 8932,
    activeListings: 7210,
    totalRevenue: 312890,
    monthlyRevenue: 21400,
    avgPrice: 5.49,
    topSeller: "Vortex Digital",
  },
  {
    id: "photos",
    name: "Zdjęcia",
    icon: "camera",
    color: "#10b981",
    totalItems: 23451,
    activeListings: 19870,
    totalRevenue: 198450,
    monthlyRevenue: 14200,
    avgPrice: 1.99,
    topSeller: "Rakus Photography",
  },
  {
    id: "artworks",
    name: "Dzieła Sztuki",
    icon: "pen-tool",
    color: "#f59e0b",
    totalItems: 4120,
    activeListings: 3450,
    totalRevenue: 567800,
    monthlyRevenue: 42300,
    avgPrice: 24.99,
    topSeller: "NexArt Studio",
  },
  {
    id: "digital",
    name: "Produkty Cyfrowe",
    icon: "package",
    color: "#ff6b35",
    totalItems: 6780,
    activeListings: 5940,
    totalRevenue: 234560,
    monthlyRevenue: 18700,
    avgPrice: 9.99,
    topSeller: "CyberBeats",
  },
];

export const REVENUE: RevenueData = {
  daily: 8743,
  yesterday: 7821,
  monthly: 198430,
  lastMonth: 174200,
  yearly: 1847320,
  lastYear: 1423100,
  totalEver: 7234890,
  platformCut: 89430,
  creatorCut: 109000,
  activeSubscriptions: 47830,
  marketplaceSales: 131160,
  promotionRevenue: 28900,
};

export const REVENUE_SOURCES: RevenueSource[] = [
  { name: "Subskrypcje", amount: 89430, percent: 45, color: "#00d4ff", icon: "star" },
  { name: "Marketplace", amount: 54870, percent: 27.7, color: "#9333ea", icon: "shopping-bag" },
  { name: "Promocje", amount: 28900, percent: 14.6, color: "#f59e0b", icon: "zap" },
  { name: "Reklamy", amount: 16840, percent: 8.5, color: "#10b981", icon: "target" },
  { name: "API Access", amount: 8390, percent: 4.2, color: "#ff6b35", icon: "code" },
];

export const PAYOUT_REQUESTS: PayoutRequest[] = [
  {
    id: "pay1",
    creator: "Astraea Nova",
    amount: 11423.5,
    method: "Stripe",
    status: "Pending",
    requestedAt: "Dziś, 09:14",
    tier: "LEGEND",
    tierColor: "#e879f9",
  },
  {
    id: "pay2",
    creator: "NexArt Studio",
    amount: 17836.0,
    method: "Bank Transfer",
    status: "Processing",
    requestedAt: "Dziś, 07:30",
    tier: "BUSINESS",
    tierColor: "#8b5cf6",
  },
  {
    id: "pay3",
    creator: "Vortex Digital",
    amount: 8654.25,
    method: "PayPal",
    status: "Completed",
    requestedAt: "Wczoraj, 18:22",
    tier: "ELITE",
    tierColor: "#f59e0b",
  },
  {
    id: "pay4",
    creator: "Rakus Photography",
    amount: 5390.8,
    method: "Stripe",
    status: "Completed",
    requestedAt: "Wczoraj, 14:05",
    tier: "CREATOR+",
    tierColor: "#06b6d4",
  },
  {
    id: "pay5",
    creator: "CyberBeats",
    amount: 3891.0,
    method: "PayPal",
    status: "Failed",
    requestedAt: "2 dni temu",
    tier: "CREATOR+",
    tierColor: "#06b6d4",
  },
];

export const PROMOTION_SLOTS: PromotionSlot[] = [
  { id: "ps1", type: "Promowany Post", icon: "zap", price: 4.99, duration: "24h", active: 234, revenue: 1167, color: "#f59e0b" },
  { id: "ps2", type: "Promowany Profil", icon: "user", price: 9.99, duration: "7 dni", active: 89, revenue: 889, color: "#00d4ff" },
  { id: "ps3", type: "Promowana Muzyka", icon: "music", price: 14.99, duration: "7 dni", active: 47, revenue: 705, color: "#9333ea" },
  { id: "ps4", type: "Promowana Grafika", icon: "image", price: 12.99, duration: "7 dni", active: 61, revenue: 792, color: "#06b6d4" },
  { id: "ps5", type: "Promowana Społeczność", icon: "users", price: 19.99, duration: "30 dni", active: 23, revenue: 460, color: "#10b981" },
];
