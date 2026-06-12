import { Feather } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StarField from "@/components/StarField";
import { REVENUE, REVENUE_SOURCES } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

type Period = "daily" | "monthly" | "yearly";

const PERIOD_LABELS: Record<Period, string> = {
  daily: "Dziś",
  monthly: "Ten Miesiąc",
  yearly: "Ten Rok",
};

export default function EarningsScreen() {
  const colors = useColors();
  const [period, setPeriod] = useState<Period>("monthly");

  const mainValue =
    period === "daily"
      ? REVENUE.daily
      : period === "monthly"
        ? REVENUE.monthly
        : REVENUE.yearly;

  const prevValue =
    period === "daily"
      ? REVENUE.yesterday
      : period === "monthly"
        ? REVENUE.lastMonth
        : REVENUE.lastYear;

  const changePercent = (((mainValue - prevValue) / prevValue) * 100).toFixed(1);
  const isPositive = mainValue >= prevValue;

  const platformForPeriod =
    period === "daily"
      ? REVENUE.platformCut / 30
      : period === "monthly"
        ? REVENUE.platformCut
        : REVENUE.platformCut * 12;

  const creatorForPeriod =
    period === "daily"
      ? REVENUE.creatorCut / 30
      : period === "monthly"
        ? REVENUE.creatorCut
        : REVENUE.creatorCut * 12;

  const maxSource = Math.max(...REVENUE_SOURCES.map((s) => s.amount));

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
        {/* Period Toggle */}
        <View style={[styles.periodBar, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {(["daily", "monthly", "yearly"] as Period[]).map((p) => {
            const active = period === p;
            return (
              <TouchableOpacity
                key={p}
                style={[styles.periodBtn, active && { backgroundColor: colors.card }]}
                onPress={() => setPeriod(p)}
              >
                <Text style={[styles.periodText, { color: active ? colors.primary : colors.mutedForeground }, active && { fontWeight: "700" }]}>
                  {PERIOD_LABELS[p]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Main Revenue Card */}
        <View style={[styles.heroCard, { backgroundColor: colors.card, borderColor: "#10b981" + "55" }]}>
          <Text style={[styles.heroLabel, { color: colors.mutedForeground }]}>
            CAŁKOWITE PRZYCHODY — {PERIOD_LABELS[period].toUpperCase()}
          </Text>
          <Text style={[styles.heroValue, { color: "#10b981" }]}>
            €{mainValue.toLocaleString()}
          </Text>
          <View style={styles.changeRow}>
            <Feather
              name={isPositive ? "trending-up" : "trending-down"}
              size={14}
              color={isPositive ? "#10b981" : "#ef4444"}
            />
            <Text style={[styles.changeText, { color: isPositive ? "#10b981" : "#ef4444" }]}>
              {isPositive ? "+" : ""}{changePercent}% vs poprzedni okres
            </Text>
          </View>
        </View>

        {/* Split */}
        <View style={styles.splitRow}>
          <SplitCard
            label="Platforma"
            value={platformForPeriod}
            color="#00d4ff"
            icon="shield"
            colors={colors}
          />
          <SplitCard
            label="Twórcy"
            value={creatorForPeriod}
            color="#9333ea"
            icon="users"
            colors={colors}
          />
        </View>

        {/* All Time Stats */}
        <SectionHead title="STATYSTYKI ŁĄCZNE" icon="database" color={colors.primary} colors={colors} />
        <View style={styles.allTimeGrid}>
          <AllTimeStat label="Łącznie (all-time)" value={`€${(REVENUE.totalEver / 1000000).toFixed(2)}M`} color="#f59e0b" colors={colors} />
          <AllTimeStat label="Aktywne subskrypcje" value={REVENUE.activeSubscriptions.toLocaleString()} color="#00d4ff" colors={colors} />
          <AllTimeStat label="Sprzedaż Marketplace" value={`€${REVENUE.marketplaceSales.toLocaleString()}`} color="#9333ea" colors={colors} />
          <AllTimeStat label="Przychód z promocji" value={`€${REVENUE.promotionRevenue.toLocaleString()}`} color="#ff6b35" colors={colors} />
        </View>

        {/* Revenue Sources */}
        <SectionHead title="ŹRÓDŁA PRZYCHODÓW" icon="pie-chart" color={colors.primary} colors={colors} />
        <View style={[styles.sourcesCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          {REVENUE_SOURCES.map((source) => (
            <View key={source.name} style={styles.sourceRow}>
              <View style={[styles.sourceIcon, { backgroundColor: source.color + "22" }]}>
                <Feather name={source.icon as any} size={13} color={source.color} />
              </View>
              <View style={{ flex: 1 }}>
                <View style={styles.sourceNameRow}>
                  <Text style={[styles.sourceName, { color: colors.foreground }]}>{source.name}</Text>
                  <Text style={[styles.sourcePercent, { color: source.color }]}>{source.percent}%</Text>
                </View>
                <View style={[styles.sourceTrack, { backgroundColor: colors.muted }]}>
                  <View
                    style={[
                      styles.sourceFill,
                      {
                        backgroundColor: source.color,
                        width: `${(source.amount / maxSource) * 100}%`,
                      },
                    ]}
                  />
                </View>
              </View>
              <Text style={[styles.sourceValue, { color: colors.foreground }]}>
                €{source.amount.toLocaleString()}
              </Text>
            </View>
          ))}
        </View>

        {/* Growth Timeline (simplified visual) */}
        <SectionHead title="WZROST SPRZEDAŻY" icon="activity" color={colors.primary} colors={colors} />
        <View style={[styles.growthCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <View style={styles.growthRow}>
            {[65, 72, 58, 80, 91, 85, 96, 88, 103, 115, 109, 131].map((val, i) => (
              <View key={i} style={styles.barCol}>
                <View
                  style={[
                    styles.growthBar,
                    {
                      height: (val / 131) * 80,
                      backgroundColor:
                        i === 11 ? colors.primary : colors.primary + "44",
                      borderRadius: 3,
                    },
                  ]}
                />
              </View>
            ))}
          </View>
          <View style={styles.growthLabels}>
            {["Sty", "Lut", "Mar", "Kwi", "Maj", "Cze", "Lip", "Sie", "Wrz", "Paź", "Lis", "Gru"].map(
              (m) => (
                <Text key={m} style={[styles.monthLabel, { color: colors.mutedForeground }]}>
                  {m}
                </Text>
              )
            )}
          </View>
          <Text style={[styles.growthNote, { color: colors.mutedForeground }]}>
            +29.8% wzrost rok do roku
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function SplitCard({
  label,
  value,
  color,
  icon,
  colors,
}: {
  label: string;
  value: number;
  color: string;
  icon: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.splitCard, { backgroundColor: colors.card, borderColor: color + "44" }]}>
      <View style={[styles.splitIcon, { backgroundColor: color + "22" }]}>
        <Feather name={icon as any} size={16} color={color} />
      </View>
      <Text style={[styles.splitLabel, { color: colors.mutedForeground }]}>{label}</Text>
      <Text style={[styles.splitValue, { color }]}>€{Math.round(value).toLocaleString()}</Text>
    </View>
  );
}

function AllTimeStat({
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
    <View style={[styles.allTimeStat, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.atValue, { color }]}>{value}</Text>
      <Text style={[styles.atLabel, { color: colors.mutedForeground }]}>{label}</Text>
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
  periodBar: {
    flexDirection: "row",
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 16,
    gap: 2,
  },
  periodBtn: { flex: 1, paddingVertical: 9, alignItems: "center", borderRadius: 9 },
  periodText: { fontSize: 12, fontWeight: "600" },
  heroCard: {
    borderRadius: 16,
    borderWidth: 1.5,
    padding: 22,
    alignItems: "center",
    gap: 8,
    marginBottom: 14,
  },
  heroLabel: { fontSize: 10, fontWeight: "700", letterSpacing: 1 },
  heroValue: { fontSize: 42, fontWeight: "900", letterSpacing: -1 },
  changeRow: { flexDirection: "row", alignItems: "center", gap: 6 },
  changeText: { fontSize: 13, fontWeight: "600" },
  splitRow: { flexDirection: "row", gap: 8, marginBottom: 20 },
  splitCard: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    alignItems: "center",
    gap: 6,
  },
  splitIcon: { width: 36, height: 36, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  splitLabel: { fontSize: 11, fontWeight: "500" },
  splitValue: { fontSize: 18, fontWeight: "800" },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
    marginTop: 4,
  },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  allTimeGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 20 },
  allTimeStat: {
    width: "48%",
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    gap: 4,
  },
  atValue: { fontSize: 17, fontWeight: "800" },
  atLabel: { fontSize: 10, fontWeight: "500" },
  sourcesCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 14,
    marginBottom: 20,
  },
  sourceRow: { flexDirection: "row", alignItems: "center", gap: 10 },
  sourceIcon: { width: 32, height: 32, borderRadius: 8, alignItems: "center", justifyContent: "center" },
  sourceNameRow: { flexDirection: "row", justifyContent: "space-between", marginBottom: 5 },
  sourceName: { fontSize: 12, fontWeight: "600" },
  sourcePercent: { fontSize: 11, fontWeight: "700" },
  sourceTrack: { height: 5, borderRadius: 3, overflow: "hidden" },
  sourceFill: { height: "100%", borderRadius: 3 },
  sourceValue: { fontSize: 12, fontWeight: "700", width: 70, textAlign: "right" },
  growthCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 10,
  },
  growthRow: { flexDirection: "row", alignItems: "flex-end", gap: 3, height: 90, paddingBottom: 4 },
  barCol: { flex: 1, alignItems: "center", justifyContent: "flex-end" },
  growthBar: { width: "100%" },
  growthLabels: { flexDirection: "row", gap: 3 },
  monthLabel: { flex: 1, fontSize: 8, textAlign: "center" },
  growthNote: { fontSize: 11, textAlign: "center", fontStyle: "italic" },
});
