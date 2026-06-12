import { Feather } from "@expo/vector-icons";
import React from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import StarField from "@/components/StarField";
import { PROMOTION_SLOTS, REVENUE, REVENUE_SOURCES } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

const REVENUE_STREAM_ICONS: Record<string, string> = {
  "Subskrypcje Premium": "star",
  "Marketplace": "shopping-bag",
  "Promowane posty": "zap",
  "Promowane profile": "user",
  "Promowane społeczności": "users",
  "Reklamy sponsorowane": "target",
  "Pakiety wsparcia projektu": "heart",
};

const REVENUE_STREAMS = [
  { name: "Subskrypcje Premium", desc: "FREE, PRO, Creator+, Elite, Business, Legend", color: "#00d4ff" },
  { name: "Marketplace", desc: "Muzyka, grafiki, zdjęcia, dzieła sztuki, produkty cyfrowe", color: "#9333ea" },
  { name: "Promowane posty", desc: "Widoczność postu przez 24h", color: "#f59e0b" },
  { name: "Promowane profile", desc: "Wyróżnienie profilu przez 7 dni", color: "#10b981" },
  { name: "Promowane społeczności", desc: "Spotlight dla społeczności przez 30 dni", color: "#06b6d4" },
  { name: "Reklamy sponsorowane", desc: "Dla pakietu Business", color: "#8b5cf6" },
  { name: "Pakiety wsparcia projektu", desc: "Jednorazowe wsparcie platformy", color: "#ff6b35" },
];

const PAYMENT_METHODS = [
  { name: "PayPal", icon: "credit-card", color: "#003087", status: "Aktywny" },
  { name: "Stripe", icon: "credit-card", color: "#635bff", status: "Aktywny" },
  { name: "Google Pay", icon: "smartphone", color: "#4285f4", status: "Wkrótce" },
  { name: "Apple Pay", icon: "smartphone", color: "#555", status: "Wkrótce" },
];

export default function MonetizationScreen() {
  const colors = useColors();

  const totalPromoRevenue = PROMOTION_SLOTS.reduce((s, p) => s + p.revenue, 0);
  const totalPromoActive = PROMOTION_SLOTS.reduce((s, p) => s + p.active, 0);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
      >
        {/* Revenue Overview */}
        <View style={styles.overviewCards}>
          <View style={[styles.bigCard, { backgroundColor: colors.card, borderColor: "#10b981" + "55" }]}>
            <Text style={[styles.bigCardLabel, { color: colors.mutedForeground }]}>PRZYCHÓD PLATFORMY (MIES.)</Text>
            <Text style={[styles.bigCardValue, { color: "#10b981" }]}>€{REVENUE.platformCut.toLocaleString()}</Text>
          </View>
          <View style={[styles.bigCard, { backgroundColor: colors.card, borderColor: "#9333ea" + "55" }]}>
            <Text style={[styles.bigCardLabel, { color: colors.mutedForeground }]}>PRZYCHÓD TWÓRCÓW (MIES.)</Text>
            <Text style={[styles.bigCardValue, { color: "#9333ea" }]}>€{REVENUE.creatorCut.toLocaleString()}</Text>
          </View>
        </View>

        <View style={styles.miniRow}>
          <MiniStat label="Aktywne subskrypcje" value={REVENUE.activeSubscriptions.toLocaleString()} color={colors.primary} colors={colors} />
          <MiniStat label="Sprzedaż Marketplace" value={`€${REVENUE.marketplaceSales.toLocaleString()}`} color="#9333ea" colors={colors} />
          <MiniStat label="Promocje" value={`€${REVENUE.promotionRevenue.toLocaleString()}`} color="#f59e0b" colors={colors} />
        </View>

        {/* Revenue Streams */}
        <SectionHead title="ŹRÓDŁA PRZYCHODÓW" icon="dollar-sign" color={colors.primary} colors={colors} />
        {REVENUE_STREAMS.map((stream, i) => (
          <View key={stream.name} style={[styles.streamCard, { backgroundColor: colors.card, borderColor: stream.color + "44", borderLeftColor: stream.color, borderLeftWidth: 3 }]}>
            <View style={[styles.streamNumWrap, { backgroundColor: stream.color + "22" }]}>
              <Text style={[styles.streamNum, { color: stream.color }]}>{i + 1}</Text>
            </View>
            <View style={[styles.streamIcon, { backgroundColor: stream.color + "22" }]}>
              <Feather name={(REVENUE_STREAM_ICONS[stream.name] ?? "dollar-sign") as any} size={15} color={stream.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.streamName, { color: colors.foreground }]}>{stream.name}</Text>
              <Text style={[styles.streamDesc, { color: colors.mutedForeground }]}>{stream.desc}</Text>
            </View>
          </View>
        ))}

        {/* Promotion Slots */}
        <SectionHead title="SLOTY PROMOCYJNE" icon="zap" color="#f59e0b" colors={colors} />
        <View style={styles.promoSummary}>
          <MiniStat label="Aktywne promocje" value={totalPromoActive.toLocaleString()} color="#f59e0b" colors={colors} />
          <MiniStat label="Dzienny przychód" value={`€${totalPromoRevenue}`} color="#10b981" colors={colors} />
        </View>
        {PROMOTION_SLOTS.map((slot) => (
          <View key={slot.id} style={[styles.promoCard, { backgroundColor: colors.card, borderColor: slot.color + "44" }]}>
            <View style={[styles.promoIcon, { backgroundColor: slot.color + "22" }]}>
              <Feather name={slot.icon as any} size={16} color={slot.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.promoType, { color: colors.foreground }]}>{slot.type}</Text>
              <Text style={[styles.promoDuration, { color: colors.mutedForeground }]}>Czas trwania: {slot.duration}</Text>
            </View>
            <View style={styles.promoRight}>
              <Text style={[styles.promoPrice, { color: slot.color }]}>€{slot.price}</Text>
              <View style={styles.promoStats}>
                <Text style={[styles.promoActive, { color: colors.mutedForeground }]}>{slot.active} aktywnych</Text>
                <Text style={[styles.promoRevenue, { color: "#10b981" }]}>€{slot.revenue}/dzień</Text>
              </View>
            </View>
          </View>
        ))}

        {/* Payment Methods */}
        <SectionHead title="METODY PŁATNOŚCI" icon="credit-card" color="#00d4ff" colors={colors} />
        <View style={[styles.payCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {PAYMENT_METHODS.map((pm, i) => (
            <View key={pm.name}>
              <View style={styles.payRow}>
                <View style={[styles.payIcon, { backgroundColor: pm.color + "22" }]}>
                  <Feather name={pm.icon as any} size={15} color={pm.color} />
                </View>
                <Text style={[styles.payName, { color: colors.foreground }]}>{pm.name}</Text>
                <View
                  style={[
                    styles.payStatus,
                    {
                      backgroundColor:
                        pm.status === "Aktywny" ? "#10b981" + "22" : colors.muted,
                    },
                  ]}
                >
                  <Text
                    style={[
                      styles.payStatusText,
                      { color: pm.status === "Aktywny" ? "#10b981" : colors.mutedForeground },
                    ]}
                  >
                    {pm.status}
                  </Text>
                </View>
              </View>
              {i < PAYMENT_METHODS.length - 1 && (
                <View style={[styles.divider, { backgroundColor: colors.border }]} />
              )}
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

function MiniStat({
  label,
  value,
  color,
  colors,
}: {
  label: string;
  value: string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.miniStat, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.miniValue, { color }]}>{value}</Text>
      <Text style={[styles.miniLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function SectionHead({
  title,
  icon,
  color,
  colors,
}: {
  title: string;
  icon: string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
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
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  overviewCards: { flexDirection: "row", gap: 8, marginBottom: 10 },
  bigCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 6,
    alignItems: "center",
  },
  bigCardLabel: { fontSize: 8, fontWeight: "700", letterSpacing: 0.5, textAlign: "center" },
  bigCardValue: { fontSize: 20, fontWeight: "900" },
  miniRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  miniStat: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 10, alignItems: "center", gap: 4 },
  miniValue: { fontSize: 13, fontWeight: "800" },
  miniLabel: { fontSize: 8, fontWeight: "500", textAlign: "center" },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12, marginTop: 4 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  streamCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  streamNumWrap: { width: 24, height: 24, borderRadius: 6, alignItems: "center", justifyContent: "center" },
  streamNum: { fontSize: 11, fontWeight: "800" },
  streamIcon: { width: 34, height: 34, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  streamName: { fontSize: 13, fontWeight: "700", marginBottom: 2 },
  streamDesc: { fontSize: 11 },
  promoSummary: { flexDirection: "row", gap: 8, marginBottom: 10 },
  promoCard: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
    gap: 10,
  },
  promoIcon: { width: 38, height: 38, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  promoType: { fontSize: 13, fontWeight: "700", marginBottom: 2 },
  promoDuration: { fontSize: 11 },
  promoRight: { alignItems: "flex-end", gap: 4 },
  promoPrice: { fontSize: 16, fontWeight: "800" },
  promoStats: { gap: 2, alignItems: "flex-end" },
  promoActive: { fontSize: 10 },
  promoRevenue: { fontSize: 10, fontWeight: "700" },
  payCard: { borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  payRow: { flexDirection: "row", alignItems: "center", gap: 12, padding: 14 },
  payIcon: { width: 36, height: 36, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  payName: { flex: 1, fontSize: 14, fontWeight: "600" },
  payStatus: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  payStatusText: { fontSize: 11, fontWeight: "700" },
  divider: { height: 1, marginHorizontal: 14 },
});
