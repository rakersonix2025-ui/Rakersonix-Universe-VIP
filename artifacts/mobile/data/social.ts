export type Story = {
  id: string;
  user: string;
  avatar: string;
  hasNew: boolean;
  isOwner?: boolean;
};

export type Post = {
  id: string;
  user: string;
  avatar: string;
  coverColor: string;
  tier: string;
  tierColor: string;
  content: string;
  image?: string;
  likes: number;
  comments: number;
  shares: number;
  time: string;
  tags: string[];
  type: "post" | "reel" | "art" | "music";
  reelDuration?: string;
  liked?: boolean;
};

export type UserProfile = {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverColor: string;
  bio: string;
  tier: string;
  tierColor: string;
  followers: number;
  following: number;
  posts: number;
  isOwner?: boolean;
  isVerified?: boolean;
  gallery: string[];
  specialties: string[];
};

export const STORIES: Story[] = [
  { id: "s0", user: "Rakersonix", avatar: "R", hasNew: true, isOwner: true },
  { id: "s1", user: "NovaStar", avatar: "N", hasNew: true },
  { id: "s2", user: "VexorArt", avatar: "V", hasNew: true },
  { id: "s3", user: "CosmoBeats", avatar: "C", hasNew: false },
  { id: "s4", user: "OrionDraw", avatar: "O", hasNew: true },
  { id: "s5", user: "AstralSky", avatar: "A", hasNew: false },
  { id: "s6", user: "NebulaSnd", avatar: "N", hasNew: true },
  { id: "s7", user: "StarForge", avatar: "S", hasNew: false },
];

export const POSTS: Post[] = [
  {
    id: "p1",
    user: "Rakersonix",
    avatar: "R",
    coverColor: "#f59e0b",
    tier: "LEGEND",
    tierColor: "#f59e0b",
    content: "🌌 Witajcie w Rakersonix Universe! To miejsce, gdzie sztuka spotyka kosmos. Dzielcie się swoimi dziełami, inspirujcie innych i budujmy razem galaktyczną społeczność!",
    likes: 2847,
    comments: 342,
    shares: 891,
    time: "2 godziny temu",
    tags: ["#rakersonix", "#universe", "#community"],
    type: "post",
    liked: false,
  },
  {
    id: "p2",
    user: "NovaStar_Art",
    avatar: "N",
    coverColor: "#9333ea",
    tier: "ELITE",
    tierColor: "#9333ea",
    content: "Nowa seria: Galaktyczne Sny 🎨 Każdy obraz to 40+ godzin pracy w Procreate. Czy warto było? Oceńcie sami! Link do zakupu w marketplace 👇",
    likes: 1203,
    comments: 87,
    shares: 234,
    time: "5 godzin temu",
    tags: ["#digitalart", "#procreate", "#space"],
    type: "art",
    liked: false,
  },
  {
    id: "p3",
    user: "CosmoBeats",
    avatar: "C",
    coverColor: "#00d4ff",
    tier: "PRO",
    tierColor: "#00d4ff",
    content: "🎵 Nowy track: 'Voyage Through Nebula' — ambient space music z synthwave elementami. Dostępny do licencjonowania na marketplace!",
    likes: 892,
    comments: 156,
    shares: 445,
    time: "8 godzin temu",
    tags: ["#spacemusic", "#synthwave", "#ambient"],
    type: "music",
    reelDuration: "3:42",
    liked: false,
  },
  {
    id: "p4",
    user: "VexorArt",
    avatar: "V",
    coverColor: "#ef4444",
    tier: "CREATOR",
    tierColor: "#ef4444",
    content: "Timelapse tworzenia 'Ostatni Strażnik' — mój najlepszy projekt tego roku! 🚀 Od szkicu do finalnej wersji 3D w 60 sekund.",
    likes: 3421,
    comments: 231,
    shares: 678,
    time: "1 dzień temu",
    tags: ["#timelapse", "#3dart", "#scifi"],
    type: "reel",
    reelDuration: "0:58",
    liked: false,
  },
  {
    id: "p5",
    user: "OrionDraw",
    avatar: "O",
    coverColor: "#10b981",
    tier: "PRO",
    tierColor: "#10b981",
    content: "Kolekcja Nebula Warriors — 12 unikalnych postaci z galaktycznej ery wojennej. Każda z własną historią i lore. Kup zestaw lub pojedyncze sztuki! 🛡️",
    likes: 1876,
    comments: 94,
    shares: 312,
    time: "2 dni temu",
    tags: ["#characterart", "#nft", "#collection"],
    type: "art",
    liked: false,
  },
  {
    id: "p6",
    user: "AstralSky",
    avatar: "A",
    coverColor: "#635bff",
    tier: "ELITE",
    tierColor: "#635bff",
    content: "Tutorial: Jak tworzyć muzykę kosmiczną od zera? Nowa seria za darmo dla subskrybentów PRO+. Pierwsze 3 lekcje już dostępne! 🎼",
    likes: 2100,
    comments: 445,
    shares: 789,
    time: "3 dni temu",
    tags: ["#tutorial", "#music", "#spacemusic"],
    type: "music",
    reelDuration: "12:30",
    liked: false,
  },
];

export const USER_PROFILES: UserProfile[] = [
  {
    id: "owner",
    name: "Rakersonix",
    username: "@rakersonix",
    avatar: "R",
    coverColor: "#f59e0b",
    bio: "👑 Założyciel Rakersonix Universe | Twórca galaktycznej społeczności | Brak limitów, nieskończone możliwości",
    tier: "LEGEND",
    tierColor: "#f59e0b",
    followers: 284700,
    following: 42,
    posts: 1337,
    isOwner: true,
    isVerified: true,
    gallery: ["#9333ea", "#00d4ff", "#ef4444", "#10b981", "#f59e0b", "#635bff"],
    specialties: ["Założyciel", "Admin", "Legend"],
  },
  {
    id: "u1",
    name: "Nova Star",
    username: "@novastar_art",
    avatar: "N",
    coverColor: "#9333ea",
    bio: "Digital artist specializing in space & sci-fi art. Available for commissions 🎨",
    tier: "ELITE",
    tierColor: "#9333ea",
    followers: 45200,
    following: 892,
    posts: 234,
    isVerified: true,
    gallery: ["#9333ea", "#7c3aed", "#4f46e5", "#6366f1", "#8b5cf6", "#a78bfa"],
    specialties: ["Digital Art", "Procreate", "Sci-Fi"],
  },
  {
    id: "u2",
    name: "Cosmo Beats",
    username: "@cosmobeats",
    avatar: "C",
    coverColor: "#00d4ff",
    bio: "🎵 Space music producer | Synthwave & Ambient | Available for licensing",
    tier: "PRO",
    tierColor: "#00d4ff",
    followers: 18900,
    following: 421,
    posts: 87,
    isVerified: false,
    gallery: ["#00d4ff", "#0ea5e9", "#06b6d4", "#22d3ee", "#67e8f9", "#a5f3fc"],
    specialties: ["Music", "Synthwave", "Ambient"],
  },
  {
    id: "u3",
    name: "Vexor Art",
    username: "@vexorart",
    avatar: "V",
    coverColor: "#ef4444",
    bio: "3D Artist & Animator | Timelapse creator | Sci-fi worlds builder 🚀",
    tier: "CREATOR",
    tierColor: "#ef4444",
    followers: 67400,
    following: 1203,
    posts: 412,
    isVerified: true,
    gallery: ["#ef4444", "#dc2626", "#b91c1c", "#f97316", "#fb923c", "#fdba74"],
    specialties: ["3D Art", "Animation", "Timelapse"],
  },
];
