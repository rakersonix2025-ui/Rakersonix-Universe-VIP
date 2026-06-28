import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import { useAuth } from "@/context/AuthContext";
import { usePayout } from "@/context/PayoutContext";
import { REVENUE, PAYOUT_REQUESTS, OWNER_BALANCE } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

type QuickAction = {
  icon: string;
  label: string;
  sublabel: string;
  color: string;
  route: string;
};

const QUICK_ACTIONS: QuickAction[] = [
  { icon: "credit-card", label: "Saldo i Wypłaty", sublabel: "Główne saldo właściciela", color: "#f59e0b", route: "/admin/balance" },
  { icon: "trending-up", label: "Finance Dashboard", sublabel: "Przychody i wypłaty", color: "#10b981", route: "/admin/founder-finance" },
  { icon: "shield", label: "Ustawienia Wypłat", sublabel: "Metody płatności", color: "#f59e0b", route: "/admin/payout-settings" },
  { icon: "edit-3", label: "Metody Płatności", sublabel: "PayPal, Bank, Stripe", color: "#9333ea", route: "/admin/payout-methods" },
  { icon: "users", label: "Creator Economy", sublabel: "Twórcy i rankingi", color: "#00d4ff", route: "/admin/creator-economy" },
  { icon: "send", label: "Wypłaty", sublabel: "Zatwierdzanie wniosków", color: "#ef4444", route: "/admin/payouts" },
  { icon: "dollar-sign", label: "Monetyzacja", sublabel: "Źródła przychodów", color: "#ff6b35", route: "/admin/monetization" },
  { icon: "shopping-bag", label: "Marketplace", sublabel: "Produkty i kategorie", color: "#22d3ee", route: "/admin/marketplace" },
  { icon: "star", label: "Subskrypcje", sublabel: "Pakiety premium", color: "#e879f9", route: "/admin/subscriptions" },
];

export default function OwnerPanelScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { session, logout } = useAuth();
  const { payout } = usePayout();

  const pendingPayouts = PAYOUT_REQUESTS.filter(
    (p) => p.status === "Pending" || p.status === "Processing"
  ).length;

  const handleLogout = () => {
    Alert.alert(
      "Wyloguj właściciela",
      "Czy na pewno chcesz się wylogować z panelu właściciela?",
      [
        { text: "Anuluj", style: "cancel" },
        {
          text: "Wyloguj",
          style: "destructive",
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            await logout();
            router.replace("/(tabs)/profile");
          },
        },
      ]
    );
  };

  const loginDate = session?.loginAt
    ? new Date(session.loginAt).toLocaleString("pl-PL")
    : "—";

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
      >
        {/* Owner Hero Card */}
        <LinearGradient
          colors={["#451a03", "#78350f", "#451a03"]}
          style={[styles.heroCard, { borderColor: "#f59e0b66" }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroTop}>
            <View style={[styles.avatarRing, { borderColor: "#f59e0b" }]}>
              <Text style={styles.avatarEmoji}>👑</Text>
            </View>
            <View style={{ flex: 1 }}>
              <View style={styles.ownerBadgeRow}>
                <View style={[styles.legendBadge, { backgroundColor: "#f59e0b22", borderColor: "#f59e0b" }]}>
                  <Text style={[styles.legendText, { color: "#f59e0b" }]}>👑 LEGEND FOUNDER</Text>
                </View>
              </View>
              <Text style={styles.ownerName}>Rakersonix</Text>
              <Text style={styles.ownerEmail}>{session?.email}</Text>
            </View>
            <TouchableOpacity
              style={[styles.logoutBtn, { backgroundColor: "#ef444422", borderColor: "#ef444455" }]}
              onPress={handleLogout}
            >
              <Feather name="log-out" size={14} color="#ef4444" />
            </TouchableOpacity>
          </View>
          <View style={[styles.heroStats, { borderTopColor: "#f59e0b33" }]}>
            <HeroStat label="Plan" value="LEGEND ∞" color="#f59e0b" />
            <HeroStat label="Prowizja" value="0%" color="#10b981" />
            <HeroStat label="Limity" value="BRAK" color="#00d4ff" />
            <HeroStat label="Sesja od" value={loginDate.split(",")[0]} color="#9333ea" />
          </View>
        </LinearGradient>

        {/* Main Balance Card */}
        <TouchableOpacity
          style={[styles.balanceCard, { borderColor: "#f59e0b55" }]}
          onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push("/admin/balance"); }}
          activeOpacity={0.85}
        >
          <LinearGradient colors={["#1a1200", "#2d1f00", "#1a1200"]} style={StyleSheet.absoluteFill} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} />
          <View style={styles.balanceLeft}>
            <Text style={styles.balanceLabel}>💰 GŁÓWNE SALDO</Text>
            <Text style={styles.balanceAmount}>€{OWNER_BALANCE.total.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
            <View style={styles.balanceSubs}>
              <Text style={[styles.balanceSub, { color: "#10b98199" }]}>🛒 €{OWNER_BALANCE.sales.toLocaleString()}</Text>
              <Text style={[styles.balanceSub, { color: "#9333ea99" }]}>❤️ €{OWNER_BALANCE.donations.toLocaleString()}</Text>
              <Text style={[styles.balanceSub, { color: "#00d4ff99" }]}>📈 €{OWNER_BALANCE.investors.toLocaleString()}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.balanceWithdrawBtn, { backgroundColor: "#f59e0b" }]}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy); router.push("/admin/balance"); }}
          >
            <Feather name="arrow-up-right" size={16} color="#000" />
            <Text style={styles.balanceWithdrawText}>WYPŁAĆ</Text>
          </TouchableOpacity>
        </TouchableOpacity>

        {/* Quick Stats */}
        <View style={styles.statsRow}>
          <StatBox label="Przychód roczny" value={`€${(REVENUE.yearly / 1000).toFixed(0)}K`} color="#10b981" colors={colors} />
          <StatBox label="Oczekujące wypłaty" value={`${pendingPayouts}`} color="#f59e0b" colors={colors} />
          <StatBox label="Metody płatności" value={[payout.paypal, payout.bank, payout.stripe].filter(Boolean).length + "/3"} color="#9333ea" colors={colors} />
        </View>

        {/* Owner Powers Notice */}
        <View style={[styles.powersCard, { backgroundColor: "#10b98112", borderColor: "#10b98133" }]}>
          <Feather name="zap" size={14} color="#10b981" />
          <View style={{ flex: 1 }}>
            <Text style={[styles.powersTitle, { color: "#10b981" }]}>Uprawnienia właściciela</Text>
            <Text style={[styles.powersDesc, { color: colors.mutedForeground }]}>
              Tylko Ty możesz zatwierdzać/odrzucać wypłaty, zmieniać ustawienia płatności i modyfikować konfigurację platformy.
            </Text>
          </View>
        </View>

        {/* Pending Alert */}
        {pendingPayouts > 0 && (
          <TouchableOpacity
            style={[styles.alertCard, { backgroundColor: "#f59e0b15", borderColor: "#f59e0b" }]}
            onPress={() => router.push("/admin/founder-finance")}
          >
            <View style={[styles.alertDot, { backgroundColor: "#f59e0b" }]} />
            <Text style={[styles.alertText, { color: "#f59e0b" }]}>
              {pendingPayouts} {pendingPayouts === 1 ? "wypłata czeka" : "wypłaty czekają"} na Twoją decyzję
            </Text>
            <Feather name="chevron-right" size={16} color="#f59e0b" />
          </TouchableOpacity>
        )}

        {/* Section */}
        <SectionHead title="PANEL WŁAŚCICIELA" icon="grid" color={colors.primary} colors={colors} />

        {/* Quick Actions Grid */}
        <View style={styles.actionsGrid}>
          {QUICK_ACTIONS.map((action) => (
            <TouchableOpacity
              key={action.route}
              style={[styles.actionCard, { backgroundColor: colors.card, borderColor: action.color + "44" }]}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push(action.route as any);
              }}
            >
              <View style={[styles.actionIcon, { backgroundColor: action.color + "22" }]}>
                <Feather name={action.icon as any} size={20} color={action.color} />
              </View>
              <Text style={[styles.actionLabel, { color: colors.foreground }]}>{action.label}</Text>
              <Text style={[styles.actionSub, { color: colors.mutedForeground }]} numberOfLines={1}>
                {action.sublabel}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Security Log */}
        <View style={[styles.secLog, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.secLogHeader}>
            <Feather name="list" size={13} color={colors.primary} />
            <Text style={[styles.secLogTitle, { color: colors.foreground }]}>Log sesji właściciela</Text>
          </View>
          <View style={styles.secLogRow}>
            <Feather name="check-circle" size={12} color="#10b981" />
            <Text style={[styles.secLogText, { color: colors.mutedForeground }]}>
              Zalogowano: {loginDate}
            </Text>
          </View>
          <View style={styles.secLogRow}>
            <Feather name="shield" size={12} color="#f59e0b" />
            <Text style={[styles.secLogText, { color: colors.mutedForeground }]}>
              Plan: LEGEND (dożywotni, bez limitów)
            </Text>
          </View>
          <View style={styles.secLogRow}>
            <Feather name="lock" size={12} color="#9333ea" />
            <Text style={[styles.secLogText, { color: colors.mutedForeground }]}>
              Dostęp: Pełna kontrola platformy
            </Text>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function HeroStat({ label, value, color }: { label: string; value: string; color: string }) {
  return (
    <View style={styles.heroStatBox}>
      <Text style={[styles.heroStatValue, { color }]}>{value}</Text>
      <Text style={styles.heroStatLabel}>{label}</Text>
    </View>
  );
}

function StatBox({ label, value, color, colors }: { label: string; value: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function SectionHead({ title, icon, color, colors }: { title: string; icon: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.sectionHead}>
      <Feather name={icon as any} size={12} color={color} />
      <Text style={[styles.sectionTitle, { color }]}>{title}</Text>
      <View style={[styles.line, { backgroundColor: colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  heroCard: { borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 14, gap: 14 },
  heroTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  avatarRing: { width: 60, height: 60, borderRadius: 30, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  avatarEmoji: { fontSize: 30 },
  ownerBadgeRow: { marginBottom: 4 },
  legendBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6, borderWidth: 1 },
  legendText: { fontSize: 9, fontWeight: "900", letterSpacing: 0.5 },
  ownerName: { fontSize: 20, fontWeight: "900", color: "#fff" },
  ownerEmail: { fontSize: 11, color: "#f59e0b99", marginTop: 1 },
  logoutBtn: { padding: 10, borderRadius: 10, borderWidth: 1 },
  heroStats: { flexDirection: "row", borderTopWidth: 1, paddingTop: 12, gap: 0 },
  heroStatBox: { flex: 1, alignItems: "center", gap: 3 },
  heroStatValue: { fontSize: 13, fontWeight: "800" },
  heroStatLabel: { fontSize: 9, color: "#ffffff66", fontWeight: "500" },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 12 },
  statBox: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 10, alignItems: "center", gap: 4 },
  statValue: { fontSize: 14, fontWeight: "800" },
  statLabel: { fontSize: 9, fontWeight: "500", textAlign: "center" },
  powersCard: { flexDirection: "row", alignItems: "flex-start", gap: 10, borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 10 },
  powersTitle: { fontSize: 12, fontWeight: "700", marginBottom: 3 },
  powersDesc: { fontSize: 11, lineHeight: 16 },
  alertCard: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 10, borderWidth: 1.5, padding: 14, marginBottom: 14 },
  alertDot: { width: 8, height: 8, borderRadius: 4 },
  alertText: { flex: 1, fontSize: 13, fontWeight: "600" },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12, marginTop: 4 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  actionsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10, marginBottom: 16 },
  actionCard: { width: "47%", borderRadius: 12, borderWidth: 1, padding: 14, gap: 8 },
  actionIcon: { width: 42, height: 42, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  actionLabel: { fontSize: 13, fontWeight: "700" },
  actionSub: { fontSize: 10 },
  secLog: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 10, marginBottom: 8 },
  secLogHeader: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 4 },
  secLogTitle: { fontSize: 13, fontWeight: "700" },
  secLogRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  secLogText: { fontSize: 11 },
  balanceCard: { flexDirection: "row", alignItems: "center", borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 14, overflow: "hidden", gap: 12 },
  balanceLeft: { flex: 1, gap: 4 },
  balanceLabel: { fontSize: 9, fontWeight: "800", color: "#f59e0b99", letterSpacing: 2 },
  balanceAmount: { fontSize: 26, fontWeight: "900", color: "#f59e0b" },
  balanceSubs: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  balanceSub: { fontSize: 10, fontWeight: "600" },
  balanceWithdrawBtn: { flexDirection: "row", alignItems: "center", gap: 4, borderRadius: 12, paddingHorizontal: 14, paddingVertical: 10 },
  balanceWithdrawText: { fontSize: 12, fontWeight: "900", color: "#000", letterSpacing: 0.5 },
});
