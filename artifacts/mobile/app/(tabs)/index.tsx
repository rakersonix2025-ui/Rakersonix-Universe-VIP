import { Feather } from "@expo/vector-icons";
import React, { useRef } from "react";
import {
  Animated,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import NewsCard from "@/components/NewsCard";
import StarField from "@/components/StarField";
import StatCard from "@/components/StatCard";
import { FACTIONS, NEWS, PLANETS, SHIPS } from "@/data/universe";
import { useColors } from "@/hooks/useColors";

export default function UniverseScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const scrollY = useRef(new Animated.Value(0)).current;

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, 1],
    extrapolate: "clamp",
  });

  const heroScale = scrollY.interpolate({
    inputRange: [-100, 0],
    outputRange: [1.1, 1],
    extrapolate: "clamp",
  });

  const topPad =
    Platform.OS === "web" ? 67 : insets.top;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />

      {/* Sticky header overlay */}
      <Animated.View
        style={[
          styles.stickyHeader,
          {
            top: topPad,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
            opacity: headerOpacity,
          },
        ]}
        pointerEvents="none"
      >
        <Text style={[styles.stickyTitle, { color: colors.primary }]}>
          RAKERSONIX UNIVERSE
        </Text>
      </Animated.View>

      <Animated.ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: true }
        )}
        scrollEventThrottle={16}
        contentContainerStyle={{
          paddingTop: topPad,
          paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
        }}
      >
        {/* Hero */}
        <Animated.View
          style={[styles.heroContainer, { transform: [{ scale: heroScale }] }]}
        >
          <Image
            source={require("../../assets/images/fleet.png")}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={[styles.heroOverlay, { backgroundColor: colors.background + "88" }]} />
          <View style={styles.heroContent}>
            <Text style={[styles.heroEyebrow, { color: colors.primary }]}>
              YEAR 800 AR · ACTIVE CONFLICT
            </Text>
            <Text style={[styles.heroTitle, { color: colors.foreground }]}>
              RAKERSONIX{"\n"}UNIVERSE
            </Text>
            <Text style={[styles.heroSub, { color: colors.mutedForeground }]}>
              5 Factions · 5 Worlds · 1 Anomaly
            </Text>
          </View>
        </Animated.View>

        {/* Universe Stats */}
        <View style={styles.section}>
          <View style={styles.statsRow}>
            <StatCard label="PLANETS" value={`${PLANETS.length}`} color={colors.primary} />
            <StatCard label="FACTIONS" value={`${FACTIONS.length}`} color={colors.secondary} />
            <StatCard label="VESSELS" value={`${SHIPS.length}`} color={colors.accent} />
            <StatCard label="LORE ENTRIES" value="5" color={colors.gold} />
          </View>
        </View>

        {/* Alert Banner */}
        <View style={styles.section}>
          <TouchableOpacity
            style={[
              styles.alertBanner,
              { backgroundColor: "#ef444420", borderColor: "#ef4444" },
            ]}
          >
            <View style={styles.alertBlink}>
              <View style={[styles.blink, { backgroundColor: "#ef4444" }]} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.alertTitle, { color: "#ef4444" }]}>
                ACTIVE THREAT — VORTHANEX ANOMALY
              </Text>
              <Text style={[styles.alertSub, { color: colors.mutedForeground }]}>
                Unidentified structure transmitting. Dominion fleet on standby.
              </Text>
            </View>
            <Feather name="chevron-right" size={16} color="#ef4444" />
          </TouchableOpacity>
        </View>

        {/* Latest Intel */}
        <View style={styles.section}>
          <SectionHeader title="LATEST INTEL" icon="radio" color={colors.primary} />
          {NEWS.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </View>

        {/* Featured World */}
        <View style={styles.section}>
          <SectionHeader title="FEATURED WORLD" icon="globe" color={colors.secondary} />
          <View
            style={[
              styles.featureCard,
              { backgroundColor: colors.card, borderColor: PLANETS[2].color + "44" },
            ]}
          >
            <Image
              source={require("../../assets/images/planet_crystal.png")}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={styles.featureOverlay} />
            <View style={styles.featureContent}>
              <Text style={[styles.featureType, { color: PLANETS[2].color }]}>
                {PLANETS[2].type.toUpperCase()}
              </Text>
              <Text style={[styles.featureName, { color: colors.foreground }]}>
                {PLANETS[2].name}
              </Text>
              <Text
                style={[styles.featureDesc, { color: colors.mutedForeground }]}
                numberOfLines={2}
              >
                {PLANETS[2].description}
              </Text>
            </View>
          </View>
        </View>

        {/* Featured Station */}
        <View style={styles.section}>
          <SectionHeader title="DEEP SPACE STATION" icon="anchor" color={colors.accent} />
          <View
            style={[
              styles.featureCard,
              { backgroundColor: colors.card, borderColor: colors.accent + "44" },
            ]}
          >
            <Image
              source={require("../../assets/images/station.png")}
              style={styles.featureImage}
              resizeMode="cover"
            />
            <View style={styles.featureOverlay} />
            <View style={styles.featureContent}>
              <Text style={[styles.featureType, { color: colors.accent }]}>
                ORBITAL PLATFORM
              </Text>
              <Text style={[styles.featureName, { color: colors.foreground }]}>
                Station Nexus-7
              </Text>
              <Text
                style={[styles.featureDesc, { color: colors.mutedForeground }]}
                numberOfLines={2}
              >
                The largest neutral trading hub in the outer rim. 340,000 permanent residents.
                Under joint oversight of the Crystal Covenant and Free Systems Alliance.
              </Text>
            </View>
          </View>
        </View>
      </Animated.ScrollView>
    </View>
  );
}

function SectionHeader({
  title,
  icon,
  color,
}: {
  title: string;
  icon: string;
  color: string;
}) {
  return (
    <View style={styles.sectionHeader}>
      <Feather name={icon as any} size={13} color={color} />
      <Text style={[styles.sectionTitle, { color }]}>{title}</Text>
      <View style={[styles.sectionLine, { backgroundColor: color + "33" }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  stickyHeader: {
    position: "absolute",
    left: 0,
    right: 0,
    zIndex: 10,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  stickyTitle: {
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 2,
  },
  heroContainer: {
    height: 280,
    overflow: "hidden",
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
  },
  heroContent: {
    position: "absolute",
    bottom: 28,
    left: 20,
    right: 20,
  },
  heroEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 2,
    marginBottom: 6,
  },
  heroTitle: {
    fontSize: 36,
    fontWeight: "900",
    letterSpacing: -1,
    lineHeight: 40,
    marginBottom: 8,
  },
  heroSub: {
    fontSize: 13,
    fontWeight: "500",
  },
  section: {
    paddingHorizontal: 16,
    marginTop: 20,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
  },
  alertBanner: {
    borderRadius: 10,
    borderWidth: 1,
    padding: 14,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  alertBlink: {
    width: 10,
    height: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  blink: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  alertTitle: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
    marginBottom: 2,
  },
  alertSub: {
    fontSize: 11,
    lineHeight: 15,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.5,
  },
  sectionLine: {
    flex: 1,
    height: 1,
  },
  featureCard: {
    borderRadius: 14,
    borderWidth: 1,
    overflow: "hidden",
    height: 200,
  },
  featureImage: {
    width: "100%",
    height: "100%",
  },
  featureOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "#08080fcc",
  },
  featureContent: {
    position: "absolute",
    bottom: 16,
    left: 16,
    right: 16,
  },
  featureType: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.5,
    marginBottom: 4,
  },
  featureName: {
    fontSize: 20,
    fontWeight: "800",
    marginBottom: 6,
  },
  featureDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
});
