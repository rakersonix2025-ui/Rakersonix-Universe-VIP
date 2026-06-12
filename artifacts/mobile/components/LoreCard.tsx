import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import { Animated, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useColors } from "@/hooks/useColors";
import type { LoreEntry } from "@/data/universe";

const CATEGORY_CONFIG: Record<string, { color: string; icon: string }> = {
  History: { color: "#f59e0b", icon: "book" },
  Discovery: { color: "#00d4ff", icon: "star" },
  Mystery: { color: "#9333ea", icon: "eye" },
  Alert: { color: "#ef4444", icon: "alert-triangle" },
  Technology: { color: "#10b981", icon: "cpu" },
};

type Props = {
  entry: LoreEntry;
  isFav: boolean;
  onToggleFav: () => void;
};

export default function LoreCard({ entry, isFav, onToggleFav }: Props) {
  const colors = useColors();
  const [expanded, setExpanded] = useState(false);
  const scale = React.useRef(new Animated.Value(1)).current;
  const config = CATEGORY_CONFIG[entry.category] ?? { color: colors.primary, icon: "file-text" };

  const handlePressIn = () =>
    Animated.spring(scale, { toValue: 0.98, useNativeDriver: true }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpanded((e) => !e);
  };

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onToggleFav();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderLeftColor: config.color,
            borderLeftWidth: 3,
          },
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        activeOpacity={1}
      >
        <View style={styles.topRow}>
          <View style={[styles.catIcon, { backgroundColor: config.color + "22" }]}>
            <Feather name={config.icon as any} size={14} color={config.color} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.title, { color: colors.foreground }]} numberOfLines={2}>
              {entry.title}
            </Text>
            <View style={styles.metaRow}>
              <Text style={[styles.era, { color: config.color }]}>{entry.era}</Text>
              <Text style={[styles.dot, { color: colors.mutedForeground }]}>·</Text>
              <Text style={[styles.year, { color: colors.mutedForeground }]}>{entry.year}</Text>
            </View>
          </View>
          <TouchableOpacity onPress={handleFav} style={styles.favBtn}>
            <Feather
              name="bookmark"
              size={18}
              color={isFav ? "#f59e0b" : colors.mutedForeground}
            />
          </TouchableOpacity>
        </View>

        <Text
          style={[styles.content, { color: colors.mutedForeground }]}
          numberOfLines={expanded ? undefined : 3}
        >
          {entry.content}
        </Text>

        <View style={styles.footer}>
          <View style={styles.tags}>
            {entry.tags.slice(0, 3).map((tag) => (
              <View
                key={tag}
                style={[styles.tag, { backgroundColor: colors.muted }]}
              >
                <Text style={[styles.tagText, { color: colors.mutedForeground }]}>
                  {tag}
                </Text>
              </View>
            ))}
          </View>
          <Feather
            name={expanded ? "chevron-up" : "chevron-down"}
            size={14}
            color={colors.mutedForeground}
          />
        </View>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  catIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  title: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 19,
    marginBottom: 3,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  era: {
    fontSize: 11,
    fontWeight: "600",
  },
  dot: {
    fontSize: 11,
  },
  year: {
    fontSize: 11,
  },
  favBtn: {
    padding: 4,
  },
  content: {
    fontSize: 13,
    lineHeight: 19,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  tags: {
    flexDirection: "row",
    gap: 5,
    flex: 1,
  },
  tag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 10,
    fontWeight: "500",
  },
});
