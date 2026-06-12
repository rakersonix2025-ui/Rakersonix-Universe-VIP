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
import { MARKETPLACE_CATEGORIES } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

export default function MarketplaceScreen() {
  const colors = useColors();

  const totalRevenue = MARKETPLACE_CATEGORIES.reduce((s, c) => s + c.totalRevenue, 0);
  const totalItems = MARKETPLACE_CATEGORIES.reduce((s, c) => s + c.totalItems, 0);
  const totalActive = MARKETPLACE_CATEGORIES.reduce((s, c) => s + c.activeListings, 0);
  const maxRevenue = Math.max(...MARKETPLACE_CATEGORIES.map((c) => c.totalRevenue));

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
        {/* Overview */}
        <View style={styles.overviewRow}>
          <OverviewBox label="Wszystkie produkty" value={totalItems.toLocaleString()} color="#00d4ff" colors={colors} />
          <OverviewBox label="Aktywne" value={totalActive.toLocaleString()} color="#10b981" colors={colors} />
          <OverviewBox label="Łączne przychody" value={`€${(totalRevenue / 1000).toFixed(0)}K`} color="#f59e0b" colors={colors} />
        </View>

        {/* Revenue Bar Chart */}
        <SectionHead title="UDZIAŁ W PRZYCHODACH" icon="bar-chart-2" color={colors.primary} colors={colors} />
        <View style={[styles.chartCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {MARKETPLACE_CATEGORIES.map((cat) => (
            <View key={cat.id} style={styles.barRow}>
              <View style={styles.barLabelWrap}>
                <Feather name={cat.icon as any} size={12} color={cat.color} />
                <Text style={[styles.barLabel, { color: colors.foreground }]}>{cat.name}</Text>
              </View>
              <View style={styles.barTrack}>
                <View
                  style={[
                    styles.barFill,
                    {
                      backgroundColor: cat.color,
                      width: `${(cat.totalRevenue / maxRevenue) * 100}%`,
                    },
                  ]}
                />
              </View>
              <Text style={[styles.barValue, { color: cat.color }]}>
                €{(cat.totalRevenue / 1000).toFixed(0)}K
              </Text>
            </View>
          ))}
        </View>

        {/* Category Cards */}
        <SectionHead title="KATEGORIE" icon="grid" color={colors.primary} colors={colors} />
        {MARKETPLACE_CATEGORIES.map((cat) => (
          <View
            key={cat.id}
            style={[styles.catCard, { backgroundColor: colors.card, borderColor: cat.color + "55", borderLeftColor: cat.color, borderLeftWidth: 3 }]}
          >
            <View style={styles.catTop}>
              <View style={[styles.catIcon, { backgroundColor: cat.color + "22" }]}>
                <Feather name={cat.icon as any} size={20} color={cat.color} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.catName, { color: colors.foreground }]}>{cat.name}</Text>
                <Text style={[styles.catTopSeller, { color: colors.mutedForeground }]}>
                  Top: {cat.topSeller}
                </Text>
              </View>
              <View style={styles.catRevenue}>
                <Text style={[styles.catRevenueValue, { color: cat.color }]}>
                  €{(cat.totalRevenue / 1000).toFixed(0)}K
                </Text>
                <Text style={[styles.catRevenueLabel, { color: colors.mutedForeground }]}>łącznie</Text>
              </View>
            </View>

            <View style={[styles.catDivider, { backgroundColor: colors.border }]} />

            <View style={styles.catMeta}>
              <MetaItem icon="package" label="Wszystkich" value={cat.totalItems.toLocaleString()} colors={colors} />
              <MetaItem icon="check-circle" label="Aktywnych" value={cat.activeListings.toLocaleString()} colors={colors} />
              <MetaItem icon="trending-up" label="Miesięcznie" value={`€${(cat.monthlyRevenue / 1000).toFixed(1)}K`} colors={colors} />
              <MetaItem icon="tag" label="Śr. cena" value={`€${cat.avgPrice}`} colors={colors} />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

function OverviewBox({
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
    <View style={[styles.overviewBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.ovValue, { color }]}>{value}</Text>
      <Text style={[styles.ovLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function MetaItem({
  icon,
  label,
  value,
  colors,
}: {
  icon: string;
  label: string;
  value: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.metaItem}>
      <Feather name={icon as any} size={11} color={colors.mutedForeground} />
      <Text style={[styles.metaLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text style={[styles.metaValue, { color: colors.foreground }]}>{value}</Text>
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
  overviewRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  overviewBox: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    gap: 4,
  },
  ovValue: { fontSize: 16, fontWeight: "800" },
  ovLabel: { fontSize: 9, fontWeight: "500", textAlign: "center" },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  chartCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 12,
    marginBottom: 20,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  barLabelWrap: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    width: 110,
  },
  barLabel: { fontSize: 12, fontWeight: "500" },
  barTrack: {
    flex: 1,
    height: 7,
    borderRadius: 4,
    backgroundColor: "#1a1a2e",
    overflow: "hidden",
  },
  barFill: { height: "100%", borderRadius: 4 },
  barValue: { fontSize: 11, fontWeight: "700", width: 42, textAlign: "right" },
  catCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    gap: 12,
  },
  catTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  catIcon: {
    width: 44,
    height: 44,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  catName: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  catTopSeller: { fontSize: 11 },
  catRevenue: { alignItems: "flex-end" },
  catRevenueValue: { fontSize: 16, fontWeight: "800" },
  catRevenueLabel: { fontSize: 10 },
  catDivider: { height: 1 },
  catMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  metaItem: { alignItems: "center", gap: 3 },
  metaLabel: { fontSize: 9, fontWeight: "500" },
  metaValue: { fontSize: 12, fontWeight: "700" },
});
