export type Planet = {
  id: string;
  name: string;
  type: string;
  diameter: string;
  atmosphere: string;
  population: string;
  faction: string;
  description: string;
  threat: "Low" | "Medium" | "High" | "Extreme";
  color: string;
};

export type Faction = {
  id: string;
  name: string;
  motto: string;
  members: string;
  territory: string;
  alignment: "Order" | "Chaos" | "Neutral" | "Shadow";
  description: string;
  color: string;
  icon: string;
};

export type Ship = {
  id: string;
  name: string;
  class: string;
  length: string;
  crew: string;
  speed: string;
  weapons: string[];
  faction: string;
  description: string;
  rarity: "Common" | "Rare" | "Epic" | "Legendary";
};

export type LoreEntry = {
  id: string;
  title: string;
  era: string;
  year: string;
  category: string;
  content: string;
  tags: string[];
};

export type NewsItem = {
  id: string;
  headline: string;
  summary: string;
  source: string;
  timestamp: string;
  category: "War" | "Diplomacy" | "Discovery" | "Alert" | "Event";
  urgent: boolean;
};

export const PLANETS: Planet[] = [
  {
    id: "p1",
    name: "Rakerra Prime",
    type: "Terrestrial",
    diameter: "14,200 km",
    atmosphere: "Nitrogen-Oxygen",
    population: "4.7 Billion",
    faction: "Rakersonix Dominion",
    description:
      "The capital world of the Rakersonix Dominion. A densely urbanized planet covered in gleaming spires and deep-sea megacities. The political and military heart of the known universe.",
    threat: "Low",
    color: "#00d4ff",
  },
  {
    id: "p2",
    name: "Vorthanex",
    type: "Gas Giant",
    diameter: "142,000 km",
    atmosphere: "Hydrogen-Helium Storm",
    population: "120 Million (orbital)",
    faction: "Vortex Syndicate",
    description:
      "A colossal gas giant with eternal lightning storms. Its orbital platforms harvest rare ionized crystals used in faster-than-light drives. Ruled by the ruthless Vortex Syndicate.",
    threat: "High",
    color: "#9333ea",
  },
  {
    id: "p3",
    name: "Crystalis",
    type: "Crystal World",
    diameter: "8,900 km",
    atmosphere: "Xenon-Argon",
    population: "890 Million",
    faction: "Crystal Covenant",
    description:
      "A breathtaking world of towering crystal formations reaching the upper atmosphere. The crystals emit bioluminescent pulses that guide navigation for parsecs around.",
    threat: "Medium",
    color: "#06b6d4",
  },
  {
    id: "p4",
    name: "Morx Shadow",
    type: "Dark World",
    diameter: "11,400 km",
    atmosphere: "None (toxic residue)",
    population: "Unknown",
    faction: "Shadow Dominion",
    description:
      "A world permanently shrouded in artificial darkness, home to the enigmatic Shadow Dominion. No light reaches its surface; its inhabitants navigate purely by sonar and heat signatures.",
    threat: "Extreme",
    color: "#4c1d95",
  },
  {
    id: "p5",
    name: "Solarion",
    type: "Desert World",
    diameter: "12,800 km",
    atmosphere: "CO2-Nitrogen",
    population: "2.1 Billion",
    faction: "Free Systems Alliance",
    description:
      "A scorching desert world rich in rare mineral deposits. The Free Systems Alliance established its largest trade hub here, making Solarion the economic nexus of the outer rim.",
    threat: "Medium",
    color: "#f59e0b",
  },
];

export const FACTIONS: Faction[] = [
  {
    id: "f1",
    name: "Rakersonix Dominion",
    motto: "Order Through Power",
    members: "4.7 Billion",
    territory: "Core Systems (23 planets)",
    alignment: "Order",
    description:
      "The dominant military and political force in the universe. Founded 800 years ago from the ashes of the First Galactic War, the Dominion enforces peace through overwhelming force and strict governance.",
    color: "#00d4ff",
    icon: "shield",
  },
  {
    id: "f2",
    name: "Vortex Syndicate",
    motto: "Profit is the Only Law",
    members: "340 Million",
    territory: "Outer Rim (8 stations)",
    alignment: "Chaos",
    description:
      "A powerful criminal-corporate hybrid organization that controls the interstellar black market. Their fleet of heavily armed freighters is second only to the Dominion's navy.",
    color: "#f59e0b",
    icon: "zap",
  },
  {
    id: "f3",
    name: "Crystal Covenant",
    motto: "Knowledge Before Violence",
    members: "890 Million",
    territory: "Mid-Rim (5 worlds)",
    alignment: "Neutral",
    description:
      "A scholarly faction dedicated to the study and preservation of ancient alien technology. Their mastery of crystal-based energy has made them invaluable — and untouchable — to all sides.",
    color: "#06b6d4",
    icon: "star",
  },
  {
    id: "f4",
    name: "Shadow Dominion",
    motto: "Unseen. Unstoppable.",
    members: "Unknown",
    territory: "Dark Sector (classified)",
    alignment: "Shadow",
    description:
      "A mysterious faction that emerged from the Dark Sector 200 years ago. Their technology appears centuries ahead of anyone else. No one has ever seen their leader — or confirmed their total numbers.",
    color: "#7c3aed",
    icon: "eye-off",
  },
  {
    id: "f5",
    name: "Free Systems Alliance",
    motto: "Freedom for All Worlds",
    members: "2.1 Billion",
    territory: "Outer Rim (12 worlds)",
    alignment: "Neutral",
    description:
      "A democratic coalition of independent worlds that resist Dominion control. Formed from the remnants of the Second Galactic War, the Alliance prioritizes self-determination over military power.",
    color: "#10b981",
    icon: "globe",
  },
];

export const SHIPS: Ship[] = [
  {
    id: "s1",
    name: "RXS Titan Ascendant",
    class: "Dreadnought",
    length: "4,200 m",
    crew: "82,000",
    speed: "Warp 9.4",
    weapons: ["Quantum Railguns", "Nova Torpedo Array", "Shield Disruptors"],
    faction: "Rakersonix Dominion",
    description:
      "The flagship of the Rakersonix Dominion fleet. A city-sized warship capable of reducing a planet's surface to glass in under six minutes.",
    rarity: "Legendary",
  },
  {
    id: "s2",
    name: "Shadow Wraith",
    class: "Stealth Corvette",
    length: "320 m",
    crew: "120",
    speed: "Warp 11.2",
    weapons: ["Phase Cannons", "Void Missiles"],
    faction: "Shadow Dominion",
    description:
      "Completely invisible to all known sensor arrays. Multiple confirmed kills on ships 20 times its size. Origin and construction method unknown.",
    rarity: "Legendary",
  },
  {
    id: "s3",
    name: "Vortex Marauder",
    class: "Assault Freighter",
    length: "890 m",
    crew: "3,400",
    speed: "Warp 7.8",
    weapons: ["Plasma Cannons", "EMP Arrays", "Boarding Pods"],
    faction: "Vortex Syndicate",
    description:
      "The workhorse of the Syndicate's raiding fleet. Heavily armored with concealed weapons bays, it appears as a civilian freighter until it is far too late.",
    rarity: "Epic",
  },
  {
    id: "s4",
    name: "Crystalline Seraph",
    class: "Science Vessel",
    length: "1,100 m",
    crew: "5,800",
    speed: "Warp 8.6",
    weapons: ["Crystal Resonance Beams", "Defensive Prisms"],
    faction: "Crystal Covenant",
    description:
      "Part warship, part research platform. Its crystal-lattice hull can refract energy weapons and redirect them back at attackers, making it nearly invulnerable in direct combat.",
    rarity: "Epic",
  },
  {
    id: "s5",
    name: "Alliance Liberator",
    class: "Carrier",
    length: "2,800 m",
    crew: "45,000",
    speed: "Warp 8.1",
    weapons: ["Proton Batteries", "Fighter Wings (280 craft)", "Missile Silos"],
    faction: "Free Systems Alliance",
    description:
      "The pride of the Alliance navy. Carries three full fighter squadrons and serves as mobile command center for resistance operations across the outer rim.",
    rarity: "Rare",
  },
];

export const LORE: LoreEntry[] = [
  {
    id: "l1",
    title: "The First Galactic War",
    era: "Ancient Era",
    year: "Year 0 — 200 AR",
    category: "History",
    content:
      "Before the Dominion, chaos reigned across 200 inhabited worlds. Warlords carved up star systems while billions suffered under brutal occupation. The First Galactic War began when Admiral Rakerson united the twelve core worlds under a single banner. His tactics were ruthless but effective — within fifty years, order had been established across the known universe. The year of the Dominion's founding became Year Zero of the new calendar.",
    tags: ["War", "Dominion", "Rakerson", "Founding"],
  },
  {
    id: "l2",
    title: "The Crystal Awakening",
    era: "Middle Era",
    year: "Year 340 AR",
    category: "Discovery",
    content:
      "On a remote desert world, a Dominion survey team discovered an ancient alien structure made entirely of crystallized energy. The discovery sparked a scientific revolution. Within a generation, crystal-based technology had transformed FTL travel, weapons, and medicine. The Crystal Covenant formed around the scholars who dedicated their lives to understanding the alien builders — a civilization that had vanished 50,000 years before humanity reached the stars.",
    tags: ["Crystal", "Discovery", "Covenant", "Ancient"],
  },
  {
    id: "l3",
    title: "Rise of the Shadow Dominion",
    era: "Modern Era",
    year: "Year 600 AR",
    category: "Mystery",
    content:
      "They appeared without warning. Three Dominion cruisers vanished near the Dark Sector border. When a search fleet was sent, only debris remained — but not from the cruisers. Something had struck them with weapons that left no known energy signature. Over the next decade, seventeen more ships disappeared. Then, a single message was broadcast on all frequencies: 'The Shadow Dominion claims the Dark Sector. Enter at your own erasure.' No negotiation was ever possible. No diplomat returned.",
    tags: ["Shadow", "Mystery", "Dark Sector", "Contact"],
  },
  {
    id: "l4",
    title: "The Second Galactic War",
    era: "Modern Era",
    year: "Year 680-720 AR",
    category: "History",
    content:
      "The Vortex Syndicate's assassination of Dominion Governor Kareth II triggered forty years of open war. The outer rim erupted into chaos as three major factions fought for control. The Crystal Covenant brokered a ceasefire only after both sides had suffered catastrophic losses. Out of the ashes rose the Free Systems Alliance — a coalition of outer rim worlds that refused to be pawns in future wars. The peace holds today, though barely.",
    tags: ["War", "Syndicate", "Alliance", "Peace"],
  },
  {
    id: "l5",
    title: "The Anomaly at Vorthanex",
    era: "Current Era",
    year: "Year 800 AR (Present)",
    category: "Alert",
    content:
      "Forty-eight hours ago, all sensors across the Vorthanex system went dark simultaneously. When they came back online, something had changed. A new structure — 800 kilometers across — had appeared in orbit. No faction claims responsibility. The Crystal Covenant is calling it 'the most significant discovery in recorded history.' The Dominion has moved three battle groups to the system. The Syndicate has evacuated its orbital platforms. Whatever it is — it is already here.",
    tags: ["Anomaly", "Vorthanex", "Crisis", "Present"],
  },
];

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    headline: "BREAKING: Anomaly Structure at Vorthanex Begins Transmitting",
    summary:
      "Scientists confirm the 800-km structure has begun broadcasting a signal in an unknown language. The Crystal Covenant has deployed its entire research fleet to decode it.",
    source: "Dominion Intelligence Network",
    timestamp: "2 hours ago",
    category: "Alert",
    urgent: true,
  },
  {
    id: "n2",
    headline: "Rakersonix Dominion Deploys Battle Group Epsilon to Dark Sector",
    summary:
      "Following three unexplained vessel disappearances near the Dark Sector border, the Dominion has authorized a full military deployment. Shadow Dominion has not responded.",
    source: "Dominion Military Command",
    timestamp: "6 hours ago",
    category: "War",
    urgent: true,
  },
  {
    id: "n3",
    headline: "Free Systems Alliance Summit Reaches Historic Trade Agreement",
    summary:
      "After three months of negotiations, twelve outer rim worlds have signed the Solarion Accords, establishing the largest free trade zone outside Dominion control.",
    source: "Alliance Public Affairs",
    timestamp: "1 day ago",
    category: "Diplomacy",
    urgent: false,
  },
  {
    id: "n4",
    headline: "Crystal Covenant Unveils New FTL Drive — 40% Faster Than Current Tech",
    summary:
      "The breakthrough crystal-lattice propulsion system promises to cut travel times across the known universe in half. The Covenant is offering licensing deals to all factions.",
    source: "Crystal Covenant Research Division",
    timestamp: "2 days ago",
    category: "Discovery",
    urgent: false,
  },
  {
    id: "n5",
    headline: "Vortex Syndicate Denies Attack on Dominion Supply Convoy",
    summary:
      "Following the destruction of a 12-ship supply convoy near Outer Rim Station 7, the Syndicate issued a rare denial. Dominion investigators suspect Shadow Dominion involvement.",
    source: "Independent News Relay",
    timestamp: "3 days ago",
    category: "War",
    urgent: false,
  },
];
