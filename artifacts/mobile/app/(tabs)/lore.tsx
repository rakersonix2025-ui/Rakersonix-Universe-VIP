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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import LoreCard from "@/components/LoreCard";
import StarField from "@/components/StarField";
import { LORE } from "@/data/universe";
import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";

const CATEGORIES = ["All", "History", "Discovery", "Mystery", "Alert"];

export default function LoreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeCategory, setActiveCategory] = useState("All");
  const { toggle, isFavorite } = useFavorites();

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const filtered =
    activeCategory === "All"
      ? LORE
      : LORE.filter((e) => e.category === activeCategory);

  const CAT_COLORS: Record<string, string> = {
    History: "#f59e0b",
    Discovery: "#00d4ff",
    Mystery: "#9333ea",
    Alert: "#ef4444",
    Technology: "#10b981",
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 16 }]}>
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>
              Chronicles
            </Text>
            <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
              The lore of the Rakersonix Universe
            </Text>
          </View>
          <View
            style={[
              styles.entryCount,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.entryNum, { color: colors.primary }]}>
              {LORE.length}
            </Text>
            <Text style={[styles.entryLabel, { color: colors.mutedForeground }]}>
              entries
            </Text>
          </View>
        </View>
      </View>

      {/* Category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterRow}
        style={{ flexGrow: 0 }}
      >
        {CATEGORIES.map((cat) => {
          const active = cat === activeCategory;
          const catColor = cat === "All" ? colors.primary : CAT_COLORS[cat] ?? colors.primary;
          return (
            <TouchableOpacity
              key={cat}
              style={[
                styles.filterChip,
                {
                  backgroundColor: active ? catColor + "22" : colors.card,
                  borderColor: active ? catColor : colors.border,
                },
              ]}
              onPress={() => setActiveCategory(cat)}
            >
              {cat !== "All" && (
                <Feather
                  name={
                    cat === "History"
                      ? "book"
                      : cat === "Discovery"
                        ? "star"
                        : cat === "Mystery"
                          ? "eye"
                          : "alert-triangle"
                  }
                  size={11}
                  color={active ? catColor : colors.mutedForeground}
                />
              )}
              <Text
                style={[
                  styles.filterText,
                  { color: active ? catColor : colors.mutedForeground },
                  active && { fontWeight: "700" },
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.list,
          { paddingBottom: Platform.OS === "web" ? 34 + 84 : 100 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {filtered.length === 0 ? (
          <View style={styles.empty}>
            <Feather name="book-open" size={32} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              No entries in this category
            </Text>
          </View>
        ) : (
          filtered.map((entry) => (
            <LoreCard
              key={entry.id}
              entry={entry}
              isFav={isFavorite("lore", entry.id)}
              onToggleFav={() => toggle("lore", entry.id)}
            />
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 20,
    paddingBottom: 14,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.5,
    marginBottom: 2,
  },
  headerSub: {
    fontSize: 13,
  },
  entryCount: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
    alignItems: "center",
  },
  entryNum: {
    fontSize: 22,
    fontWeight: "800",
  },
  entryLabel: {
    fontSize: 10,
    fontWeight: "500",
  },
  filterRow: {
    paddingHorizontal: 16,
    paddingBottom: 14,
    gap: 8,
  },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    borderWidth: 1,
    gap: 5,
  },
  filterText: {
    fontSize: 12,
    fontWeight: "500",
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  empty: {
    alignItems: "center",
    paddingTop: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 14,
  },
});
