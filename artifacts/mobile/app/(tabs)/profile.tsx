import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import { FACTIONS, LORE, PLANETS, SHIPS } from "@/data/universe";
import { useFavorites } from "@/context/FavoritesContext";
import { useColors } from "@/hooks/useColors";

const ACHIEVEMENTS = [
  {
    id: "a1",
    name: "First Contact",
    desc: "Explored the universe for the first time",
    icon: "star",
    color: "#f59e0b",
    unlocked: true,
  },
  {
    id: "a2",
    name: "Archivist",
    desc: "Bookmark 3 lore entries",
    icon: "bookmark",
    color: "#00d4ff",
    unlocked: false,
    target: 3,
    type: "lore" as const,
  },
  {
    id: "a3",
    name: "Cartographer",
    desc: "Star all 5 planets",
    icon: "globe",
    color: "#10b981",
    unlocked: false,
    target: 5,
    type: "planets" as const,
  },
  {
    id: "a4",
    name: "Fleet Admiral",
    desc: "Favorite all 5 ships",
    icon: "anchor",
    color: "#9333ea",
    unlocked: false,
    target: 5,
    type: "ships" as const,
  },
  {
    id: "a5",
    name: "Diplomat",
    desc: "Follow all 5 factions",
    icon: "shield",
    color: "#ff6b35",
    unlocked: false,
    target: 5,
    type: "factions" as const,
  },
];

export default function ProfileScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { favorites, totalFavorites } = useFavorites();
  const [avatarUri, setAvatarUri] = useState<string | null>(null);
  const [bannerUri, setBannerUri] = useState<string | null>(null);

  const topPad = Platform.OS === "web" ? 67 : insets.top;

  const pickImage = async (target: "avatar" | "banner") => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      target === "avatar" ? "Zmień zdjęcie profilowe" : "Zmień zdjęcie w tle",
      "Skąd chcesz dodać zdjęcie?",
      [
        {
          text: "📷 Aparat",
          onPress: async () => {
            const { status } = await ImagePicker.requestCameraPermissionsAsync();
            if (status !== "granted") { Alert.alert("Brak uprawnień", "Zezwól na dostęp do aparatu."); return; }
            const result = await ImagePicker.launchCameraAsync({
              allowsEditing: true,
              aspect: target === "avatar" ? [1, 1] : [16, 9],
              quality: 0.85,
            });
            if (!result.canceled && result.assets[0]) {
              if (target === "avatar") setAvatarUri(result.assets[0].uri);
              else setBannerUri(result.assets[0].uri);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
          },
        },
        {
          text: "🖼️ Galeria",
          onPress: async () => {
            const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
            if (status !== "granted") { Alert.alert("Brak uprawnień", "Zezwól na dostęp do galerii."); return; }
            const result = await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ImagePicker.MediaTypeOptions.Images,
              allowsEditing: true,
              aspect: target === "avatar" ? [1, 1] : [16, 9],
              quality: 0.85,
            });
            if (!result.canceled && result.assets[0]) {
              if (target === "avatar") setAvatarUri(result.assets[0].uri);
              else setBannerUri(result.assets[0].uri);
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
          },
        },
        { text: "Anuluj", style: "cancel" },
      ]
    );
  };

  const getAchievement = (a: (typeof ACHIEVEMENTS)[0]) => {
    if (a.unlocked || !a.type) return { progress: 1, total: 1, done: true };
    const count = favorites[a.type].length;
    return { progress: count, total: a.target ?? 1, done: count >= (a.target ?? 1) };
  };

  const unlockedCount = ACHIEVEMENTS.filter((a) => {
    const { done } = getAchievement(a);
    return done;
  }).length;

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        contentContainerStyle={[
          styles.scroll,
          {
            paddingTop: topPad + 16,
            paddingBottom: Platform.OS === "web" ? 34 + 84 : 100,
          },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Profile Header */}
        <View style={styles.profileHeader}>
          {/* Banner */}
          <TouchableOpacity
            style={[styles.bannerWrapper, { backgroundColor: colors.card, borderColor: colors.border }]}
            onPress={() => pickImage("banner")}
            activeOpacity={0.85}
          >
            {bannerUri ? (
              <Image source={{ uri: bannerUri }} style={styles.bannerImage} resizeMode="cover" />
            ) : (
              <View style={[styles.bannerPlaceholder, { backgroundColor: "#00d4ff11" }]}>
                <Feather name="image" size={18} color={colors.primary} />
                <Text style={[styles.bannerPlaceholderText, { color: colors.mutedForeground }]}>Dodaj zdjęcie tła</Text>
              </View>
            )}
            <View style={styles.bannerEditBadge}>
              <Feather name="camera" size={10} color="#fff" />
            </View>
          </TouchableOpacity>

          {/* Avatar */}
          <TouchableOpacity
            style={[styles.avatarWrapper]}
            onPress={() => pickImage("avatar")}
            activeOpacity={0.85}
          >
            <View style={[styles.avatar, { backgroundColor: colors.card, borderColor: colors.primary }]}>
              {avatarUri ? (
                <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
              ) : (
                <Feather name="user" size={36} color={colors.primary} />
              )}
            </View>
            <View style={[styles.avatarEditBadge, { backgroundColor: colors.primary }]}>
              <Feather name="camera" size={11} color="#000" />
            </View>
          </TouchableOpacity>

          <Text style={[styles.username, { color: colors.foreground }]}>Commander</Text>
          <Text style={[styles.rank, { color: colors.primary }]}>RAKERSONIX EXPLORER</Text>
        </View>

        {/* Owner Panel Button */}
        <TouchableOpacity
          style={[styles.adminBtn, { backgroundColor: "#f59e0b18", borderColor: "#f59e0b", marginBottom: 8 }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
            router.push("/login");
          }}
        >
          <View style={[styles.adminBtnIcon, { backgroundColor: "#f59e0b22" }]}>
            <Text style={{ fontSize: 16 }}>👑</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.adminBtnTitle, { color: "#f59e0b" }]}>Panel Właściciela</Text>
            <Text style={[styles.adminBtnSub, { color: colors.mutedForeground }]}>
              Zaloguj się jako właściciel rakersonix77@gmail.com
            </Text>
          </View>
          <View style={[styles.founderChip, { backgroundColor: "#f59e0b33", borderColor: "#f59e0b" }]}>
            <Text style={[styles.founderChipText, { color: "#f59e0b" }]}>LEGEND</Text>
          </View>
          <Feather name="chevron-right" size={16} color="#f59e0b" />
        </TouchableOpacity>

        {/* Admin Panel Button */}
        <TouchableOpacity
          style={[styles.adminBtn, { backgroundColor: "#ef444418", borderColor: "#ef4444" }]}
          onPress={() => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            router.push("/admin");
          }}
        >
          <View style={[styles.adminBtnIcon, { backgroundColor: "#ef444422" }]}>
            <Feather name="shield" size={16} color="#ef4444" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.adminBtnTitle, { color: "#ef4444" }]}>Admin Panel</Text>
            <Text style={[styles.adminBtnSub, { color: colors.mutedForeground }]}>
              Creator Economy · Marketplace · Revenue
            </Text>
          </View>
          <View style={[styles.founderChip, { backgroundColor: "#f59e0b22" }]}>
            <Text style={[styles.founderChipText, { color: "#f59e0b" }]}>👑 FOUNDER</Text>
          </View>
          <Feather name="chevron-right" size={16} color="#ef4444" />
        </TouchableOpacity>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <StatBox label="FAVORITES" value={totalFavorites} color={colors.primary} colors={colors} />
          <StatBox label="ACHIEVEMENTS" value={`${unlockedCount}/${ACHIEVEMENTS.length}`} color={colors.gold} colors={colors} />
          <StatBox label="INTEL READ" value={5} color={colors.secondary} colors={colors} />
        </View>

        {/* Favorites Summary */}
        <View style={styles.section}>
          <SectionHead title="FAVORITES" icon="star" color={colors.primary} colors={colors} />
          <View style={[styles.favGrid, { borderColor: colors.border }]}>
            <FavRow
              icon="globe"
              label="Planets"
              count={favorites.planets.length}
              total={PLANETS.length}
              color={colors.primary}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <FavRow
              icon="shield"
              label="Factions"
              count={favorites.factions.length}
              total={FACTIONS.length}
              color={colors.secondary}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <FavRow
              icon="anchor"
              label="Ships"
              count={favorites.ships.length}
              total={SHIPS.length}
              color={colors.accent}
              colors={colors}
            />
            <View style={[styles.divider, { backgroundColor: colors.border }]} />
            <FavRow
              icon="book"
              label="Chronicles"
              count={favorites.lore.length}
              total={LORE.length}
              color={colors.gold}
              colors={colors}
            />
          </View>
        </View>

        {/* Achievements */}
        <View style={styles.section}>
          <SectionHead title="ACHIEVEMENTS" icon="award" color={colors.gold} colors={colors} />
          {ACHIEVEMENTS.map((a) => {
            const { progress, total, done } = getAchievement(a);
            return (
              <View
                key={a.id}
                style={[
                  styles.achievementCard,
                  {
                    backgroundColor: colors.card,
                    borderColor: done ? a.color + "55" : colors.border,
                    borderWidth: done ? 1.5 : 1,
                    opacity: done ? 1 : 0.6,
                  },
                ]}
              >
                <View
                  style={[
                    styles.achIcon,
                    {
                      backgroundColor: done ? a.color + "22" : colors.muted,
                    },
                  ]}
                >
                  <Feather
                    name={a.icon as any}
                    size={18}
                    color={done ? a.color : colors.mutedForeground}
                  />
                </View>
                <View style={{ flex: 1 }}>
                  <View style={styles.achRow}>
                    <Text
                      style={[
                        styles.achName,
                        { color: done ? colors.foreground : colors.mutedForeground },
                      ]}
                    >
                      {a.name}
                    </Text>
                    {done && (
                      <View
                        style={[
                          styles.doneBadge,
                          { backgroundColor: a.color + "22" },
                        ]}
                      >
                        <Feather name="check" size={10} color={a.color} />
                        <Text style={[styles.doneText, { color: a.color }]}>
                          DONE
                        </Text>
                      </View>
                    )}
                  </View>
                  <Text
                    style={[styles.achDesc, { color: colors.mutedForeground }]}
                  >
                    {a.desc}
                  </Text>
                  {!done && a.target && (
                    <View style={styles.progressContainer}>
                      <View
                        style={[
                          styles.progressBar,
                          { backgroundColor: colors.muted },
                        ]}
                      >
                        <View
                          style={[
                            styles.progressFill,
                            {
                              backgroundColor: a.color,
                              width: `${(progress / total) * 100}%`,
                            },
                          ]}
                        />
                      </View>
                      <Text
                        style={[
                          styles.progressText,
                          { color: colors.mutedForeground },
                        ]}
                      >
                        {progress}/{total}
                      </Text>
                    </View>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        {/* App Info */}
        <View style={[styles.appInfo, { borderColor: colors.border }]}>
          <Text style={[styles.appName, { color: colors.primary }]}>
            RAKERSONIX UNIVERSE
          </Text>
          <Text style={[styles.appVersion, { color: colors.mutedForeground }]}>
            Year 800 AR · v1.0.0
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

function StatBox({
  label,
  value,
  color,
  colors,
}: {
  label: string;
  value: number | string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View
      style={[
        styles.statBox,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>
        {label}
      </Text>
    </View>
  );
}

function FavRow({
  icon,
  label,
  count,
  total,
  color,
  colors,
}: {
  icon: string;
  label: string;
  count: number;
  total: number;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={styles.favRow}>
      <Feather name={icon as any} size={14} color={color} />
      <Text style={[styles.favLabel, { color: colors.foreground }]}>{label}</Text>
      <View style={{ flex: 1 }} />
      <View style={[styles.favBarWrap, { backgroundColor: colors.muted }]}>
        <View
          style={[
            styles.favBarFill,
            {
              backgroundColor: color,
              width: total > 0 ? `${(count / total) * 100}%` : "0%",
            },
          ]}
        />
      </View>
      <Text style={[styles.favCount, { color: colors.mutedForeground }]}>
        {count}/{total}
      </Text>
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
      <View style={[styles.sectionLine, { backgroundColor: color + "33" }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  profileHeader: {
    alignItems: "center",
    gap: 8,
    marginBottom: 24,
  },
  bannerWrapper: {
    width: "100%",
    height: 110,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
    marginBottom: -30,
  },
  bannerImage: { width: "100%", height: "100%" },
  bannerPlaceholder: { flex: 1, alignItems: "center", justifyContent: "center", gap: 6, flexDirection: "row" },
  bannerPlaceholderText: { fontSize: 12 },
  bannerEditBadge: {
    position: "absolute",
    bottom: 8,
    right: 8,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "#000000aa",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarWrapper: { position: "relative", marginBottom: 8 },
  avatarImage: { width: 76, height: 76, borderRadius: 38 },
  avatarEditBadge: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#08080f",
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  username: {
    fontSize: 22,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  rank: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 2,
  },
  adminBtn: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 14,
    borderWidth: 1.5,
    padding: 14,
    gap: 10,
    marginBottom: 16,
  },
  adminBtnIcon: {
    width: 38,
    height: 38,
    borderRadius: 9,
    alignItems: "center",
    justifyContent: "center",
  },
  adminBtnTitle: {
    fontSize: 14,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginBottom: 2,
  },
  adminBtnSub: {
    fontSize: 10,
    fontWeight: "500",
  },
  founderChip: {
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 6,
  },
  founderChipText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  statsRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    borderRadius: 12,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 4,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "800",
  },
  statLabel: {
    fontSize: 9,
    fontWeight: "700",
    letterSpacing: 0.5,
    textAlign: "center",
  },
  section: {
    marginBottom: 24,
    gap: 8,
  },
  sectionHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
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
  favGrid: {
    borderRadius: 12,
    borderWidth: 1,
    overflow: "hidden",
  },
  favRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 13,
    gap: 10,
  },
  favLabel: {
    fontSize: 13,
    fontWeight: "600",
  },
  favBarWrap: {
    width: 60,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  favBarFill: {
    height: "100%",
    borderRadius: 2,
  },
  favCount: {
    fontSize: 12,
    fontWeight: "600",
    minWidth: 28,
    textAlign: "right",
  },
  divider: {
    height: 1,
    marginHorizontal: 14,
  },
  achievementCard: {
    borderRadius: 12,
    padding: 14,
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  achIcon: {
    width: 40,
    height: 40,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  achRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 3,
  },
  achName: {
    fontSize: 14,
    fontWeight: "700",
  },
  doneBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 4,
  },
  doneText: {
    fontSize: 9,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  achDesc: {
    fontSize: 12,
    lineHeight: 17,
  },
  progressContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginTop: 6,
  },
  progressBar: {
    flex: 1,
    height: 4,
    borderRadius: 2,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 2,
  },
  progressText: {
    fontSize: 10,
    fontWeight: "600",
  },
  gold: {
    color: "#f59e0b",
  },
  appInfo: {
    alignItems: "center",
    borderTopWidth: 1,
    paddingTop: 20,
    gap: 4,
    marginBottom: 10,
  },
  appName: {
    fontSize: 12,
    fontWeight: "800",
    letterSpacing: 2,
  },
  appVersion: {
    fontSize: 11,
  },
});
