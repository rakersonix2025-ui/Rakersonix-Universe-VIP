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
import type { NewsItem } from "@/data/universe";

const CATEGORY_COLORS: Record<string, string> = {
  War: "#ef4444",
  Diplomacy: "#10b981",
  Discovery: "#00d4ff",
  Alert: "#f59e0b",
  Event: "#9333ea",
};

const CATEGORY_ICONS: Record<string, string> = {
  War: "alert-triangle",
  Diplomacy: "globe",
  Discovery: "star",
  Alert: "zap",
  Event: "calendar",
};

type Props = {
  item: NewsItem;
  onPress?: () => void;
};

export default function NewsCard({ item, onPress }: Props) {
  const colors = useColors();
  const scale = React.useRef(new Animated.Value(1)).current;
  const catColor = CATEGORY_COLORS[item.category] ?? colors.primary;

  const handlePressIn = () => {
    Animated.spring(scale, {
      toValue: 0.97,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start();
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress?.();
  };

  return (
    <Animated.View style={{ transform: [{ scale }] }}>
      <TouchableOpacity
        style={[
          styles.card,
          {
            backgroundColor: colors.card,
            borderColor: item.urgent ? catColor : colors.border,
            borderWidth: item.urgent ? 1.5 : 1,
          },
        ]}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        onPress={handlePress}
        activeOpacity={1}
      >
        {item.urgent && (
          <View style={[styles.urgentBadge, { backgroundColor: catColor }]}>
            <Text style={styles.urgentText}>BREAKING</Text>
          </View>
        )}
        <View style={styles.header}>
          <View style={[styles.catBadge, { backgroundColor: catColor + "22" }]}>
            <Feather
              name={CATEGORY_ICONS[item.category] as any}
              size={11}
              color={catColor}
            />
            <Text style={[styles.catText, { color: catColor }]}>
              {item.category.toUpperCase()}
            </Text>
          </View>
          <Text style={[styles.timestamp, { color: colors.mutedForeground }]}>
            {item.timestamp}
          </Text>
        </View>
        <Text
          style={[styles.headline, { color: colors.foreground }]}
          numberOfLines={2}
        >
          {item.headline}
        </Text>
        <Text
          style={[styles.summary, { color: colors.mutedForeground }]}
          numberOfLines={2}
        >
          {item.summary}
        </Text>
        <Text style={[styles.source, { color: colors.mutedForeground }]}>
          {item.source}
        </Text>
      </TouchableOpacity>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: 12,
    padding: 14,
    gap: 8,
    marginBottom: 10,
  },
  urgentBadge: {
    position: "absolute",
    top: -1,
    right: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  urgentText: {
    color: "#fff",
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginTop: 4,
  },
  catBadge: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 4,
    gap: 4,
  },
  catText: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  timestamp: {
    fontSize: 11,
  },
  headline: {
    fontSize: 14,
    fontWeight: "700",
    lineHeight: 20,
  },
  summary: {
    fontSize: 12,
    lineHeight: 17,
  },
  source: {
    fontSize: 11,
    fontStyle: "italic",
  },
});
