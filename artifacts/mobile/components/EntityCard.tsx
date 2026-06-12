import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useColors } from "@/hooks/useColors";
import type { Faction, Planet, Ship } from "@/data/universe";

type Props =
  | { type: "planet"; item: Planet; isFav: boolean; onToggleFav: () => void }
  | { type: "faction"; item: Faction; isFav: boolean; onToggleFav: () => void }
  | { type: "ship"; item: Ship; isFav: boolean; onToggleFav: () => void };

const RARITY_COLORS: Record<string, string> = {
  Legendary: "#f59e0b",
  Epic: "#9333ea",
  Rare: "#00d4ff",
  Common: "#6b7280",
};

const ALIGNMENT_COLORS: Record<string, string> = {
  Order: "#00d4ff",
  Chaos: "#f59e0b",
  Neutral: "#10b981",
  Shadow: "#7c3aed",
};

const THREAT_COLORS: Record<string, string> = {
  Low: "#10b981",
  Medium: "#f59e0b",
  High: "#ef4444",
  Extreme: "#dc2626",
};

export default function EntityCard(props: Props) {
  const colors = useColors();
  const scale = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () =>
    Animated.spring(scale, { toValue: 0.97, useNativeDriver: true }).start();
  const handlePressOut = () =>
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();

  const handleFav = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    props.onToggleFav();
  };

  const accentColor =
    props.type === "planet"
      ? props.item.color
      : props.type === "faction"
        ? props.item.color
        : RARITY_COLORS[props.item.rarity];

  const renderBadges = () => {
    if (props.type === "planet") {
      const threatColor = THREAT_COLORS[props.item.threat];
      return (
        <View style={styles.badges}>
          <View
            style={[styles.badge, { backgroundColor: accentColor + "22" }]}
          >
            <Text style={[styles.badgeText, { color: accentColor }]}>
              {props.item.type}
            </Text>
          </View>
          <View
            style={[styles.badge, { backgroundColor: threatColor + "22" }]}
          >
            <Feather name="alert-circle" size={10} color={threatColor} />
            <Text style={[styles.badgeText, { color: threatColor }]}>
              {props.item.threat}
            </Text>
          </View>
        </View>
      );
    }
    if (props.type === "faction") {
      const alignColor = ALIGNMENT_COLORS[props.item.alignment];
      return (
        <View style={styles.badges}>
          <View
            style={[styles.badge, { backgroundColor: alignColor + "22" }]}
          >
            <Text style={[styles.badgeText, { color: alignColor }]}>
              {props.item.alignment}
            </Text>
          </View>
        </View>
      );
    }
    if (props.type === "ship") {
      const rarColor = RARITY_COLORS[props.item.rarity];
      return (
        <View style={styles.badges}>
          <View style={[styles.badge, { backgroundColor: rarColor + "22" }]}>
            <Text style={[styles.badgeText, { color: rarColor }]}>
              {props.item.rarity}
            </Text>
          </View>
          <View
            style={[
              styles.badge,
              { backgroundColor: colors.muted },
            ]}
          >
            <Text style={[styles.badgeText, { color: colors.mutedForeground }]}>
              {props.item.class}
            </Text>
          </View>
        </View>
      );
    }
  };

  const renderMeta = () => {
    if (props.type === "planet") {
      return (
        <View style={styles.metaRow}>
          <MetaItem icon="users" label={props.item.population} colors={colors} />
          <MetaItem icon="shield" label={props.item.faction} colors={colors} />
        </View>
      );
    }
    if (props.type === "faction") {
      return (
        <View style={styles.metaRow}>
          <MetaItem icon="users" label={props.item.members} colors={colors} />
          <MetaItem
            icon="map-pin"
            label={`${props.item.territory.split(" ")[0]} ${props.item.territory.split(" ")[1]}`}
            colors={colors}
          />
        </View>
      );
    }
    if (props.type === "ship") {
      return (
        <View style={styles.metaRow}>
          <MetaItem icon="anchor" label={props.item.length} colors={colors} />
          <MetaItem
            icon="zap"
            label={`Warp ${props.item.speed.replace("Warp ", "")}`}
            colors={colors}
          />
        </View>
      );
    }
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            borderLeftColor: accentColor,
            borderLeftWidth: 3,
          },
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        activeOpacity={1}
      >
        <View style={styles.topRow}>
          <View style={styles.colorDot} />
          <View style={{ flex: 1 }}>
            <Text
              style={[styles.name, { color: colors.foreground }]}
              numberOfLines={1}
            >
              {props.item.name}
            </Text>
            {renderBadges()}
          </View>
          <TouchableOpacity onPress={handleFav} style={styles.favBtn}>
            <Feather
              name="star"
              size={18}
              color={props.isFav ? "#f59e0b" : colors.mutedForeground}
              fill={props.isFav ? "#f59e0b" : "transparent"}
            />
          </TouchableOpacity>
        </View>
        <Text
          style={[styles.description, { color: colors.mutedForeground }]}
          numberOfLines={2}
        >
          {props.item.description}
        </Text>
        {renderMeta()}
      </TouchableOpacity>
    </Animated.View>
  );
}

function MetaItem({
  icon,
  label,
  colors,
}: {
  icon: string;
  label: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.metaItem}>
      <Feather name={icon as any} size={11} color={colors.mutedForeground} />
      <Text
        style={[styles.metaText, { color: colors.mutedForeground }]}
        numberOfLines={1}
      >
        {label}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    gap: 8,
    marginBottom: 10,
  },
  topRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
  },
  colorDot: {
    width: 0,
    height: 0,
  },
  name: {
    fontSize: 15,
    fontWeight: "700",
    marginBottom: 4,
  },
  badges: {
    flexDirection: "row",
    gap: 6,
    flexWrap: "wrap",
  },
  badge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
    gap: 3,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "600",
  },
  favBtn: {
    padding: 4,
  },
  description: {
    fontSize: 12,
    lineHeight: 18,
  },
  metaRow: {
    flexDirection: "row",
    gap: 14,
    marginTop: 2,
  },
  metaItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    flex: 1,
  },
  metaText: {
    fontSize: 11,
    flex: 1,
  },
});
