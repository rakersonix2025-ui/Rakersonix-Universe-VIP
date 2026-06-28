export type MarketItem = {
  id: string;
  title: string;
  creator: string;
  avatar: string;
  price: number;
  currency: "EUR" | "USD";
  category: "art" | "music" | "graphic" | "3d" | "template";
  tier: "FREE" | "BASIC" | "PRO" | "ELITE" | "LEGEND";
  tags: string[];
  color: string;
  likes: number;
  sales: number;
  isNew?: boolean;
  isFeatured?: boolean;
  description: string;
  license: "Personal" | "Commercial" | "Extended";
};

export type ForgeCategory = {
  id: string;
  label: string;
  icon: string;
  color: string;
  count: number;
  description: string;
};

export const FORGE_CATEGORIES: ForgeCategory[] = [
  { id: "art", label: "Sztuka Cyfrowa", icon: "image", color: "#9333ea", count: 12847, description: "Ilustracje, koncepty, portrety" },
  { id: "music", label: "Muzyka Kosmiczna", icon: "music", color: "#00d4ff", count: 8432, description: "Tracks, soundpacki, bitsy" },
  { id: "graphic", label: "Grafika & Design", icon: "layout", color: "#10b981", count: 21033, description: "Logo, ikony, szablony" },
  { id: "3d", label: "Modele 3D", icon: "box", color: "#f59e0b", count: 4521, description: "Modele, textury, sceny" },
  { id: "template", label: "Szablony & UI", icon: "grid", color: "#635bff", count: 6789, description: "Komponenty, kit-y, presety" },
];

export const MARKET_ITEMS: MarketItem[] = [
  {
    id: "m1",
    title: "Nebula Warrior Series",
    creator: "NovaStar_Art",
    avatar: "N",
    price: 29.99,
    currency: "EUR",
    category: "art",
    tier: "ELITE",
    tags: ["sci-fi", "character", "space"],
    color: "#9333ea",
    likes: 2847,
    sales: 341,
    isFeatured: true,
    description: "12 unikalnych postaci z galaktycznej ery wojennej. Pliki PNG 4K + PSD.",
    license: "Commercial",
  },
  {
    id: "m2",
    title: "Voyage Through Nebula",
    creator: "CosmoBeats",
    avatar: "C",
    price: 14.99,
    currency: "EUR",
    category: "music",
    tier: "PRO",
    tags: ["ambient", "synthwave", "space"],
    color: "#00d4ff",
    likes: 1203,
    sales: 892,
    isFeatured: true,
    description: "Ambient space track z synthwave elementami. WAV + MP3, licencja komercyjna.",
    license: "Commercial",
  },
  {
    id: "m3",
    title: "Galactic UI Kit 2025",
    creator: "StarForge",
    avatar: "S",
    price: 49.99,
    currency: "EUR",
    category: "graphic",
    tier: "ELITE",
    tags: ["ui", "design", "futuristic"],
    color: "#10b981",
    likes: 3421,
    sales: 1204,
    isFeatured: true,
    isNew: true,
    description: "200+ komponentów UI w stylu sci-fi. Figma + Sketch + XD ready.",
    license: "Extended",
  },
  {
    id: "m4",
    title: "Cosmic Drone Pack",
    creator: "VexorArt",
    avatar: "V",
    price: 39.99,
    currency: "EUR",
    category: "3d",
    tier: "CREATOR",
    tags: ["3d", "drone", "spacecraft"],
    color: "#ef4444",
    likes: 876,
    sales: 234,
    description: "5 szczegółowych modeli dronów kosmicznych. FBX + OBJ + Blender.",
    license: "Commercial",
  },
  {
    id: "m5",
    title: "Space Ambience Pack Vol.3",
    creator: "AstralSky",
    avatar: "A",
    price: 9.99,
    currency: "EUR",
    category: "music",
    tier: "PRO",
    tags: ["sfx", "ambient", "loop"],
    color: "#635bff",
    likes: 445,
    sales: 2891,
    isNew: true,
    description: "50 loopów atmosferycznych kosmicznych. WAV 24-bit, royalty-free.",
    license: "Commercial",
  },
  {
    id: "m6",
    title: "Nebula Photography Pack",
    creator: "OrionDraw",
    avatar: "O",
    price: 19.99,
    currency: "EUR",
    category: "graphic",
    tier: "PRO",
    tags: ["photo", "nebula", "background"],
    color: "#f59e0b",
    likes: 1678,
    sales: 567,
    description: "30 zdjęć mgławic w 8K rozdzielczości. Idealne jako tła i nakładki.",
    license: "Extended",
  },
  {
    id: "m7",
    title: "Alien Script Font Set",
    creator: "NebulaSnd",
    avatar: "N",
    price: 7.99,
    currency: "EUR",
    category: "graphic",
    tier: "CREATOR",
    tags: ["font", "alien", "typography"],
    color: "#22d3ee",
    likes: 2100,
    sales: 4521,
    isNew: true,
    description: "6 czcionek w stylu pozaziemskim. OTF + TTF + WebFont.",
    license: "Commercial",
  },
  {
    id: "m8",
    title: "Battle Station Scene",
    creator: "VexorArt",
    avatar: "V",
    price: 79.99,
    currency: "EUR",
    category: "3d",
    tier: "ELITE",
    tags: ["3d", "scene", "space station"],
    color: "#ef4444",
    likes: 1432,
    sales: 89,
    isFeatured: true,
    description: "Kompletna scena stacji kosmicznej w Blender. Textury 4K, gotowe do renderowania.",
    license: "Extended",
  },
];

export type PremiumPlan = {
  id: string;
  name: string;
  price: number | "FREE" | "LIFETIME";
  period: "month" | "year" | "lifetime" | "free";
  color: string;
  gradient: [string, string];
  emoji: string;
  commission: number;
  maxUpload: string;
  maxStorage: string;
  features: string[];
  isPopular?: boolean;
  isOwner?: boolean;
};

export const PREMIUM_PLANS: PremiumPlan[] = [
  {
    id: "free",
    name: "EXPLORER",
    price: "FREE",
    period: "free",
    color: "#6b7280",
    gradient: ["#1f2937", "#111827"],
    emoji: "🌑",
    commission: 20,
    maxUpload: "5 / mies.",
    maxStorage: "1 GB",
    features: ["5 uploadów miesięcznie", "Galeria publiczna", "Komentarze i reakcje", "Marketplace (20% prowizja)"],
  },
  {
    id: "basic",
    name: "PIONEER",
    price: 4.99,
    period: "month",
    color: "#10b981",
    gradient: ["#064e3b", "#065f46"],
    emoji: "🌍",
    commission: 15,
    maxUpload: "20 / mies.",
    maxStorage: "5 GB",
    features: ["20 uploadów miesięcznie", "HD galeria", "Priorytetowe wsparcie", "Marketplace (15% prowizja)", "Badge Pioneer"],
  },
  {
    id: "creator",
    name: "CREATOR",
    price: 9.99,
    period: "month",
    color: "#f59e0b",
    gradient: ["#78350f", "#92400e"],
    emoji: "⭐",
    commission: 10,
    maxUpload: "100 / mies.",
    maxStorage: "20 GB",
    features: ["100 uploadów miesięcznie", "4K galeria", "Własny profil URL", "Marketplace (10% prowizja)", "Relacje i Reels 60s", "Badge Creator"],
  },
  {
    id: "pro",
    name: "PRO STAR",
    price: 19.99,
    period: "month",
    color: "#00d4ff",
    gradient: ["#164e63", "#0e7490"],
    emoji: "💫",
    commission: 7,
    maxUpload: "Nieograniczony",
    maxStorage: "100 GB",
    isPopular: true,
    features: ["Nieograniczone uploady", "8K galeria", "Własna domena", "Marketplace (7% prowizja)", "Reels 10 min", "Zaawansowane statystyki", "Kolaboracje", "Badge Pro Star"],
  },
  {
    id: "elite",
    name: "ELITE NOVA",
    price: 39.99,
    period: "month",
    color: "#9333ea",
    gradient: ["#3b0764", "#4c1d95"],
    emoji: "🌟",
    commission: 5,
    maxUpload: "Nieograniczony",
    maxStorage: "500 GB",
    features: ["Wszystko z PRO", "API dostęp", "Marketplace (5% prowizja)", "Dedykowany doradca", "Early access funkcji", "Własny sklep online", "Presety AI", "Badge Elite Nova"],
  },
  {
    id: "master",
    name: "GALAXY MASTER",
    price: 99.99,
    period: "month",
    color: "#ef4444",
    gradient: ["#7f1d1d", "#991b1b"],
    emoji: "🔥",
    commission: 2,
    maxUpload: "Nieograniczony",
    maxStorage: "2 TB",
    features: ["Wszystko z ELITE", "Marketplace (2% prowizja)", "Własna agencja twórców", "NFT mint tool", "Biała etykieta marketplace", "VIP wsparcie 24/7", "Kolaboracje z markami", "Badge Galaxy Master"],
  },
  {
    id: "legend",
    name: "LEGEND",
    price: "LIFETIME",
    period: "lifetime",
    color: "#f59e0b",
    gradient: ["#451a03", "#78350f"],
    emoji: "👑",
    commission: 0,
    maxUpload: "∞ Nieograniczony",
    maxStorage: "∞ Nieograniczony",
    isOwner: true,
    features: [
      "WŁAŚCICIEL — Bez żadnych limitów",
      "0% prowizja marketplace",
      "Nieograniczone wszystko",
      "Dożywotni dostęp",
      "Pełna kontrola platformy",
      "Zatwierdzanie wypłat",
      "Zmiany ustawień płatności",
      "Panel właściciela 👑",
      "Supermoce administracyjne",
      "Badge LEGEND FOUNDER",
    ],
  },
];
