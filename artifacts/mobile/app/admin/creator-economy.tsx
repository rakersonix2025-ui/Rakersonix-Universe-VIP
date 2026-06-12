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
import { CREATORS } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

type SortMode = "revenue" | "followers" | "growth";

const SORT_TABS: { key: SortMode; label: string; icon: string }[] = [
  { key: "revenue", label: "Najlepiej Sprzedający", icon: "trending-up" },
  { key: "followers", label: "Najpopularniejsi", icon: "users" },
  { key: "growth", label: "Najszybciej Rosnący", icon: "zap" },
];

export default function CreatorEconomyScreen() {
  const colors = useColors();
  const [sortMode, setSortMode] = useState<SortMode>("revenue");

  const sorted = [...CREATORS].sort((a, b) => {
    if (sortMode === "revenue") return b.totalSales - a.totalSales;
    if (sortMode === "followers") return b.followers - a.followers;
    return b.growthPercent - a.growthPercent;
  });

  const totalRevenue = CREATORS.reduce((s, c) => s + c.totalSales, 0);
  const totalFollowers = CREATORS.reduce((s, c) => s + c.followers, 0);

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
        {/* Overview Stats */}
        <View style={styles.statsRow}>
          <OverviewStat
            label="Łączna sprzedaż"
            value={`€${(totalRevenue / 1000).toFixed(0)}K`}
            color="#10b981"
            colors={colors}
          />
          <OverviewStat
            label="Łączni obserwujący"
            value={`${(totalFollowers / 1000).toFixed(0)}K`}
            color="#9333ea"
            colors={colors}
          />
          <OverviewStat
            label="Aktywni twórcy"
            value={`${CREATORS.length}`}
            color="#00d4ff"
            colors={colors}
          />
        </View>

        {/* Sort Tabs */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabRow}
          style={{ flexGrow: 0 }}
        >
          {SORT_TABS.map((tab) => {
            const active = sortMode === tab.key;
            return (
              <TouchableOpacity
                key={tab.key}
                style={[
                  styles.tab,
                  {
                    backgroundColor: active ? colors.primary + "22" : colors.card,
                    borderColor: active ? colors.primary : colors.border,
                  },
                ]}
                onPress={() => setSortMode(tab.key)}
              >
                <Feather
                  name={tab.icon as any}
                  size={12}
                  color={active ? colors.primary : colors.mutedForeground}
                />
                <Text
                  style={[
                    styles.tabText,
                    { color: active ? colors.primary : colors.mutedForeground },
                    active && { fontWeight: "700" },
                  ]}
                >
                  {tab.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Creator List */}
        {sorted.map((creator, idx) => (
          <CreatorRow
            key={creator.id}
            creator={creator}
            rank={idx + 1}
            sortMode={sortMode}
            colors={colors}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function CreatorRow({
  creator,
  rank,
  sortMode,
  colors,
}: {
  creator: (typeof CREATORS)[0];
  rank: number;
  sortMode: SortMode;
  colors: ReturnType<typeof useColors>;
}) {
  const rankColor =
    rank === 1 ? "#f59e0b" : rank === 2 ? "#9ca3af" : rank === 3 ? "#b45309" : colors.mutedForeground;

  const primaryValue =
    sortMode === "revenue"
      ? `€${creator.totalSales.toLocaleString()}`
      : sortMode === "followers"
        ? `${(creator.followers / 1000).toFixed(0)}K`
        : `+${creator.growthPercent}%`;

  const primaryLabel =
    sortMode === "revenue"
      ? "total sprzedaż"
      : sortMode === "followers"
        ? "obserwujący"
        : "wzrost";

  return (
    <View style={[styles.creatorCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Rank */}
      <View style={[styles.rankBadge, { backgroundColor: rankColor + "22" }]}>
        <Text style={[styles.rankNum, { color: rankColor }]}>#{rank}</Text>
      </View>

      {/* Avatar placeholder */}
      <View style={[styles.avatar, { backgroundColor: creator.tierColor + "33", borderColor: creator.tierColor + "66" }]}>
        <Text style={styles.avatarLetter}>{creator.name[0]}</Text>
      </View>

      {/* Info */}
      <View style={{ flex: 1, gap: 3 }}>
        <View style={styles.nameRow}>
          <Text style={[styles.creatorName, { color: colors.foreground }]} numberOfLines={1}>
            {creator.name}
          </Text>
          {creator.verified && (
            <Feather name="check-circle" size={13} color={creator.tierColor} />
          )}
        </View>
        <Text style={[styles.handle, { color: colors.mutedForeground }]}>{creator.handle}</Text>
        <View style={styles.metaRow}>
          <View style={[styles.tierBadge, { backgroundColor: creator.tierColor + "22" }]}>
            <Text style={[styles.tierText, { color: creator.tierColor }]}>{creator.tier}</Text>
          </View>
          <View style={[styles.catBadge, { backgroundColor: colors.muted }]}>
            <Text style={[styles.catText, { color: colors.mutedForeground }]}>{creator.category}</Text>
          </View>
        </View>
      </View>

      {/* Primary Value */}
      <View style={styles.valueCol}>
        <Text style={[styles.primaryValue, { color: colors.primary }]}>{primaryValue}</Text>
        <Text style={[styles.primaryLabel, { color: colors.mutedForeground }]}>{primaryLabel}</Text>
        <Text style={[styles.secondaryValue, { color: "#10b981" }]}>
          +{creator.growthPercent}% ↑
        </Text>
      </View>
    </View>
  );
}

function OverviewStat({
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
    <View style={[styles.overviewStat, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.ovValue, { color }]}>{value}</Text>
      <Text style={[styles.ovLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  overviewStat: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 4,
  },
  ovValue: { fontSize: 18, fontWeight: "800" },
  ovLabel: { fontSize: 9, fontWeight: "600", textAlign: "center", letterSpacing: 0.3 },
  tabRow: { paddingBottom: 14, gap: 8 },
  tab: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    borderWidth: 1,
  },
  tabText: { fontSize: 12, fontWeight: "600" },
  creatorCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    marginBottom: 8,
  },
  rankBadge: {
    width: 30,
    height: 30,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  rankNum: { fontSize: 12, fontWeight: "800" },
  avatar: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarLetter: { fontSize: 18, fontWeight: "800", color: "#fff" },
  nameRow: { flexDirection: "row", alignItems: "center", gap: 5 },
  creatorName: { fontSize: 13, fontWeight: "700" },
  handle: { fontSize: 11 },
  metaRow: { flexDirection: "row", gap: 5, flexWrap: "wrap" },
  tierBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  tierText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.3 },
  catBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  catText: { fontSize: 9, fontWeight: "500" },
  valueCol: { alignItems: "flex-end", gap: 2 },
  primaryValue: { fontSize: 14, fontWeight: "800" },
  primaryLabel: { fontSize: 9, fontWeight: "500" },
  secondaryValue: { fontSize: 10, fontWeight: "600" },
});
