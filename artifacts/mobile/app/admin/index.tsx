import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import { REVENUE, SUBSCRIPTION_TIERS, CREATORS, PAYOUT_REQUESTS } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

type AdminCard = {
  route: string;
  icon: string;
  label: string;
  sublabel: string;
  color: string;
  stat: string;
  statLabel: string;
};

const FOUNDER_CARDS: AdminCard[] = [
  {
    route: "/admin/founder-finance",
    icon: "trending-up",
    label: "Founder Finance",
    sublabel: "Revenue dashboard, historia, eksport",
    color: "#10b981",
    stat: `€${(REVENUE.totalEver / 1000000).toFixed(1)}M`,
    statLabel: "ALL-TIME",
  },
  {
    route: "/admin/payout-settings",
    icon: "shield",
    label: "Ustawienia Wypłat",
    sublabel: "Metody, status, audit log",
    color: "#f59e0b",
    stat: "3",
    statLabel: "METODY",
  },
  {
    route: "/admin/payout-methods",
    icon: "edit-3",
    label: "Edytuj Metody",
    sublabel: "PayPal, Bank Transfer, Stripe",
    color: "#9333ea",
    stat: "—",
    statLabel: "KONFIGURUJ",
  },
];

const ADMIN_CARDS: AdminCard[] = [
  {
    route: "/admin/creator-economy",
    icon: "users",
    label: "Creator Economy",
    sublabel: "Twórcy, rankingi, aktywność",
    color: "#9333ea",
    stat: `${CREATORS.length}`,
    statLabel: "TOP TWÓRCÓW",
  },
  {
    route: "/admin/marketplace",
    icon: "shopping-bag",
    label: "Marketplace",
    sublabel: "Muzyka, grafiki, zdjęcia, sztuka",
    color: "#00d4ff",
    stat: "55 130",
    statLabel: "PRODUKTÓW",
  },
  {
    route: "/admin/earnings",
    icon: "trending-up",
    label: "Przychody",
    sublabel: "Sprzedaż dzienna/miesięczna/roczna",
    color: "#10b981",
    stat: `€${(REVENUE.monthly / 1000).toFixed(0)}K`,
    statLabel: "TEN MIESIĄC",
  },
  {
    route: "/admin/payouts",
    icon: "send",
    label: "Wypłaty",
    sublabel: "PayPal, Stripe, Przelew bankowy",
    color: "#f59e0b",
    stat: `${PAYOUT_REQUESTS.filter((p) => p.status === "Pending" || p.status === "Processing").length}`,
    statLabel: "OCZEKUJĄCE",
  },
  {
    route: "/admin/subscriptions",
    icon: "star",
    label: "Subskrypcje",
    sublabel: "Pakiety premium, prowizje, odznaki",
    color: "#e879f9",
    stat: `${(REVENUE.activeSubscriptions / 1000).toFixed(0)}K`,
    statLabel: "AKTYWNYCH",
  },
  {
    route: "/admin/monetization",
    icon: "dollar-sign",
    label: "Monetyzacja",
    sublabel: "Źródła przychodów, promocje",
    color: "#ff6b35",
    stat: `€${(REVENUE.yearly / 1000).toFixed(0)}K`,
    statLabel: "PRZYCHÓD ROCZNY",
  },
];

export default function AdminIndexScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const topPad = Platform.OS === "web" ? 0 : insets.top;

  const pending = PAYOUT_REQUESTS.filter(
    (p) => p.status === "Pending" || p.status === "Processing"
  ).length;

  const dailyChange = (
    ((REVENUE.daily - REVENUE.yesterday) / REVENUE.yesterday) * 100
  ).toFixed(1);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: topPad + 16, paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
      >
        {/* Admin Header */}
        <View style={styles.adminHeader}>
          <View style={[styles.adminBadge, { backgroundColor: "#ef444422", borderColor: "#ef4444" }]}>
            <Feather name="shield" size={12} color="#ef4444" />
            <Text style={[styles.adminBadgeText, { color: "#ef4444" }]}>FOUNDER ADMIN</Text>
          </View>
          <Text style={[styles.adminTitle, { color: colors.foreground }]}>
            Control Center
          </Text>
          <Text style={[styles.adminSub, { color: colors.mutedForeground }]}>
            Rakersonix Universe — Admin Panel V35.5
          </Text>
        </View>

        {/* Quick stats */}
        <View style={styles.quickStats}>
          <QuickStat
            label="Dziś"
            value={`€${REVENUE.daily.toLocaleString()}`}
            change={`+${dailyChange}%`}
            positive
            colors={colors}
          />
          <QuickStat
            label="Subskrypcje"
            value={REVENUE.activeSubscriptions.toLocaleString()}
            change="+2.3%"
            positive
            colors={colors}
          />
          <QuickStat
            label="Wypłaty"
            value={pending.toString()}
            change="oczekujące"
            positive={false}
            colors={colors}
          />
        </View>

        {/* Alert if pending payouts */}
        {pending > 0 && (
          <TouchableOpacity
            style={[styles.alertBanner, { backgroundColor: "#f59e0b18", borderColor: "#f59e0b" }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
              router.push("/admin/payouts");
            }}
          >
            <Feather name="alert-circle" size={14} color="#f59e0b" />
            <Text style={[styles.alertText, { color: "#f59e0b" }]}>
              {pending} {pending === 1 ? "wypłata czeka" : "wypłaty czekają"} na zatwierdzenie
            </Text>
            <Feather name="chevron-right" size={14} color="#f59e0b" />
          </TouchableOpacity>
        )}

        {/* Section label */}
        <View style={styles.sectionHead}>
          <Feather name="grid" size={12} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>SEKCJE ADMINA</Text>
          <View style={[styles.line, { backgroundColor: colors.border }]} />
        </View>

        {/* Admin Cards */}
        <View style={styles.cardsGrid}>
          {ADMIN_CARDS.map((card) => (
            <AdminCard key={card.route} card={card} colors={colors} router={router} />
          ))}
        </View>

        {/* Founder Finance Section */}
        <View style={styles.sectionHead}>
          <Feather name="award" size={12} color="#f59e0b" />
          <Text style={[styles.sectionTitle, { color: "#f59e0b" }]}>FOUNDER FINANCE</Text>
          <View style={[styles.line, { backgroundColor: "#f59e0b33" }]} />
        </View>
        <View style={styles.cardsGrid}>
          {FOUNDER_CARDS.map((card) => (
            <AdminCard key={card.route} card={card} colors={colors} router={router} />
          ))}
        </View>

        {/* Founder Badge */}
        <View style={[styles.founderCard, { backgroundColor: "#f59e0b14", borderColor: "#f59e0b55" }]}>
          <Text style={styles.founderEmoji}>👑</Text>
          <View>
            <Text style={[styles.founderTitle, { color: "#f59e0b" }]}>FOUNDER CROWN</Text>
            <Text style={[styles.founderSub, { color: colors.mutedForeground }]}>
              Pełny dostęp · 0% prowizji · Wszystkie funkcje
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function AdminCard({
  card,
  colors,
  router,
}: {
  card: AdminCard;
  colors: ReturnType<typeof useColors>;
  router: ReturnType<typeof useRouter>;
}) {
  return (
    <TouchableOpacity
      style={[
        styles.adminCard,
        { backgroundColor: colors.card, borderColor: card.color + "44" },
      ]}
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        router.push(card.route as any);
      }}
      activeOpacity={0.85}
    >
      <View style={[styles.cardIconWrap, { backgroundColor: card.color + "22" }]}>
        <Feather name={card.icon as any} size={20} color={card.color} />
      </View>
      <View style={styles.cardBody}>
        <Text style={[styles.cardLabel, { color: colors.foreground }]}>{card.label}</Text>
        <Text style={[styles.cardSublabel, { color: colors.mutedForeground }]} numberOfLines={1}>
          {card.sublabel}
        </Text>
      </View>
      <View style={styles.cardRight}>
        <Text style={[styles.cardStat, { color: card.color }]}>{card.stat}</Text>
        <Text style={[styles.cardStatLabel, { color: colors.mutedForeground }]}>
          {card.statLabel}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

function QuickStat({
  label,
  value,
  change,
  positive,
  colors,
}: {
  label: string;
  value: string;
  change: string;
  positive: boolean;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.quickStatBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.qsLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text style={[styles.qsValue, { color: colors.foreground }]}>{value}</Text>
      <Text style={[styles.qsChange, { color: positive ? "#10b981" : "#f59e0b" }]}>
        {change}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  adminHeader: { marginBottom: 20, gap: 6 },
  adminBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 1,
  },
  adminBadgeText: { fontSize: 10, fontWeight: "800", letterSpacing: 1 },
  adminTitle: { fontSize: 26, fontWeight: "900", letterSpacing: -0.5 },
  adminSub: { fontSize: 12 },
  quickStats: { flexDirection: "row", gap: 8, marginBottom: 14 },
  quickStatBox: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    gap: 3,
    alignItems: "center",
  },
  qsLabel: { fontSize: 9, fontWeight: "600", letterSpacing: 0.5, textTransform: "uppercase" },
  qsValue: { fontSize: 15, fontWeight: "800" },
  qsChange: { fontSize: 10, fontWeight: "600" },
  alertBanner: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    marginBottom: 14,
  },
  alertText: { flex: 1, fontSize: 12, fontWeight: "600" },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  cardsGrid: { gap: 8, marginBottom: 20 },
  adminCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
  },
  cardIconWrap: {
    width: 44,
    height: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  cardBody: { flex: 1, gap: 3 },
  cardLabel: { fontSize: 14, fontWeight: "700" },
  cardSublabel: { fontSize: 11 },
  cardRight: { alignItems: "flex-end", gap: 2 },
  cardStat: { fontSize: 16, fontWeight: "800" },
  cardStatLabel: { fontSize: 8, fontWeight: "700", letterSpacing: 0.5 },
  founderCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    borderRadius: 14,
    borderWidth: 1,
    padding: 16,
  },
  founderEmoji: { fontSize: 32 },
  founderTitle: { fontSize: 14, fontWeight: "800", letterSpacing: 1 },
  founderSub: { fontSize: 11, marginTop: 2 },
});
