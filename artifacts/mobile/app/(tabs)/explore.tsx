import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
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
import EntityCard from "@/components/EntityCard";
import StarField from "@/components/StarField";
import { FACTIONS, PLANETS, SHIPS } from "@/data/universe";
import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";

type Tab = "planets" | "factions" | "ships";

const TABS: { key: Tab; label: string; icon: string; count: number }[] = [
  { key: "planets", label: "Planets", icon: "globe", count: PLANETS.length },
  { key: "factions", label: "Factions", icon: "shield", count: FACTIONS.length },
  { key: "ships", label: "Ships", icon: "anchor", count: SHIPS.length },
];

export default function ExploreScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<Tab>("planets");
  const { toggle, isFavorite } = useFavorites();

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const handleTab = (tab: Tab) => {
    Haptics.selectionAsync();
    setActiveTab(tab);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />

      {/* Header */}
      <View style={[styles.header, { paddingTop: topPad + 16 }]}>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          Explore
        </Text>
        <Text style={[styles.headerSub, { color: colors.mutedForeground }]}>
          The known universe
        </Text>
      </View>

      {/* Tab Bar */}
      <View style={[styles.tabBar, { backgroundColor: colors.muted, borderColor: colors.border }]}>
        {TABS.map((tab) => {
          const active = activeTab === tab.key;
          return (
            <TouchableOpacity
              key={tab.key}
              style={[
                styles.tabItem,
                active && { backgroundColor: colors.card },
              ]}
              onPress={() => handleTab(tab.key)}
            >
              <Feather
                name={tab.icon as any}
                size={14}
                color={active ? colors.primary : colors.mutedForeground}
              />
              <Text
                style={[
                  styles.tabLabel,
                  { color: active ? colors.primary : colors.mutedForeground },
                  active && { fontWeight: "700" },
                ]}
              >
                {tab.label}
              </Text>
              <View
                style={[
                  styles.tabCount,
                  {
                    backgroundColor: active
                      ? colors.primary + "33"
                      : colors.border,
                  },
                ]}
              >
                <Text
                  style={[
                    styles.tabCountText,
                    { color: active ? colors.primary : colors.mutedForeground },
                  ]}
                >
                  {tab.count}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={[
          styles.list,
          {
            paddingBottom:
              Platform.OS === "web" ? 34 + 84 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {activeTab === "planets" &&
          PLANETS.map((item) => (
            <EntityCard
              key={item.id}
              type="planet"
              item={item}
              isFav={isFavorite("planets", item.id)}
              onToggleFav={() => toggle("planets", item.id)}
            />
          ))}

        {activeTab === "factions" &&
          FACTIONS.map((item) => (
            <EntityCard
              key={item.id}
              type="faction"
              item={item}
              isFav={isFavorite("factions", item.id)}
              onToggleFav={() => toggle("factions", item.id)}
            />
          ))}

        {activeTab === "ships" &&
          SHIPS.map((item) => (
            <EntityCard
              key={item.id}
              type="ship"
              item={item}
              isFav={isFavorite("ships", item.id)}
              onToggleFav={() => toggle("ships", item.id)}
            />
          ))}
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
    paddingBottom: 16,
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
  tabBar: {
    flexDirection: "row",
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    marginBottom: 14,
    gap: 2,
  },
  tabItem: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 9,
    borderRadius: 9,
    gap: 5,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: "600",
  },
  tabCount: {
    paddingHorizontal: 5,
    paddingVertical: 1,
    borderRadius: 4,
  },
  tabCountText: {
    fontSize: 10,
    fontWeight: "700",
  },
  list: {
    paddingHorizontal: 16,
    paddingTop: 4,
  },
});
