import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import { POSTS, STORIES, USER_PROFILES, type Post } from "@/data/social";
import { useColors } from "@/hooks/useColors";

const { width: W } = Dimensions.get("window");

type FeedFilter = "all" | "post" | "art" | "music" | "reel";

const FILTER_OPTIONS: { key: FeedFilter; label: string; icon: string }[] = [
  { key: "all", label: "Wszystkie", icon: "grid" },
  { key: "post", label: "Posty", icon: "file-text" },
  { key: "art", label: "Sztuka", icon: "image" },
  { key: "music", label: "Muzyka", icon: "music" },
  { key: "reel", label: "Reele", icon: "film" },
];

export default function SocialScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [posts, setPosts] = useState(POSTS);
  const [filter, setFilter] = useState<FeedFilter>("all");
  const [activeTab, setActiveTab] = useState<"feed" | "profiles" | "gallery">("feed");

  const filtered = filter === "all" ? posts : posts.filter((p) => p.type === filter);

  const handleLike = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }
          : p
      )
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: Platform.OS === "web" ? 60 : 100 },
        ]}
        stickyHeaderIndices={[0]}
      >
        {/* Header */}
        <View style={[styles.header, { backgroundColor: colors.background }]}>
          <Text style={[styles.headerTitle, { color: colors.foreground }]}>
            🌌 <Text style={{ color: colors.primary }}>Social</Text> Universe
          </Text>
          <TouchableOpacity
            style={[styles.addBtn, { backgroundColor: colors.primary + "22", borderColor: colors.primary + "55" }]}
            onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium); router.push("/compose"); }}
          >
            <Feather name="plus" size={18} color={colors.primary} />
          </TouchableOpacity>
        </View>

        {/* Main Tabs */}
        <View style={styles.mainTabRow}>
          {(["feed", "profiles", "gallery"] as const).map((t) => (
            <TouchableOpacity
              key={t}
              style={[
                styles.mainTab,
                activeTab === t && { borderBottomColor: colors.primary, borderBottomWidth: 2 },
              ]}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveTab(t);
              }}
            >
              <Text
                style={[
                  styles.mainTabText,
                  { color: activeTab === t ? colors.primary : colors.mutedForeground },
                  activeTab === t && { fontWeight: "700" },
                ]}
              >
                {t === "feed" ? "Tablica" : t === "profiles" ? "Profile" : "Galeria"}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {activeTab === "feed" && (
          <>
            {/* Stories */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.storiesScroll} contentContainerStyle={styles.storiesContent}>
              {STORIES.map((s) => (
                <TouchableOpacity key={s.id} style={styles.storyItem} onPress={() => Haptics.selectionAsync()}>
                  <View style={[styles.storyRing, { borderColor: s.hasNew ? colors.primary : colors.border }]}>
                    <View style={[styles.storyAvatar, { backgroundColor: s.isOwner ? "#f59e0b" : colors.card }]}>
                      <Text style={[styles.storyLetter, { color: s.isOwner ? "#000" : colors.foreground }]}>{s.avatar}</Text>
                    </View>
                    {s.isOwner && <View style={styles.ownerCrown}><Text style={{ fontSize: 8 }}>👑</Text></View>}
                  </View>
                  <Text style={[styles.storyName, { color: colors.mutedForeground }]} numberOfLines={1}>{s.user}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>

            {/* Filter */}
            <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow} style={{ flexGrow: 0 }}>
              {FILTER_OPTIONS.map((f) => {
                const active = filter === f.key;
                return (
                  <TouchableOpacity
                    key={f.key}
                    style={[styles.filterChip, { backgroundColor: active ? colors.primary + "22" : colors.card, borderColor: active ? colors.primary : colors.border }]}
                    onPress={() => setFilter(f.key)}
                  >
                    <Feather name={f.icon as any} size={11} color={active ? colors.primary : colors.mutedForeground} />
                    <Text style={[styles.filterText, { color: active ? colors.primary : colors.mutedForeground }, active && { fontWeight: "700" }]}>
                      {f.label}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>

            {/* Posts Feed */}
            {filtered.map((post) => (
              <PostCard key={post.id} post={post} colors={colors} onLike={() => handleLike(post.id)} />
            ))}
          </>
        )}

        {activeTab === "profiles" && (
          <ProfilesGrid colors={colors} />
        )}

        {activeTab === "gallery" && (
          <GalleryGrid colors={colors} />
        )}
      </ScrollView>
    </View>
  );
}

function PostCard({ post, colors, onLike }: { post: Post; colors: ReturnType<typeof useColors>; onLike: () => void }) {
  const typeIcons: Record<string, string> = { post: "file-text", art: "image", music: "music", reel: "film" };
  const typeColors: Record<string, string> = { post: colors.primary, art: "#9333ea", music: "#10b981", reel: "#ef4444" };

  return (
    <View style={[styles.postCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {/* Post Header */}
      <View style={styles.postHeader}>
        <View style={[styles.postAvatar, { backgroundColor: post.coverColor + "33", borderColor: post.coverColor + "66" }]}>
          <Text style={[styles.postAvatarLetter, { color: post.coverColor }]}>{post.avatar}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.postNameRow}>
            <Text style={[styles.postUser, { color: colors.foreground }]}>{post.user}</Text>
            <View style={[styles.tierBadge, { backgroundColor: post.tierColor + "22" }]}>
              <Text style={[styles.tierText, { color: post.tierColor }]}>{post.tier}</Text>
            </View>
          </View>
          <Text style={[styles.postTime, { color: colors.mutedForeground }]}>{post.time}</Text>
        </View>
        <View style={[styles.typeIcon, { backgroundColor: typeColors[post.type] + "22" }]}>
          <Feather name={typeIcons[post.type] as any} size={13} color={typeColors[post.type]} />
          {post.reelDuration && (
            <Text style={[styles.reelDur, { color: typeColors[post.type] }]}>{post.reelDuration}</Text>
          )}
        </View>
      </View>

      {/* Cover visual */}
      <View style={[styles.postCover, { backgroundColor: post.coverColor + "18" }]}>
        {post.type === "reel" && (
          <View style={[styles.reelPlay, { backgroundColor: post.coverColor + "44" }]}>
            <Feather name="play" size={28} color={post.coverColor} />
            <Text style={[styles.reelLabel, { color: post.coverColor }]}>REEL</Text>
          </View>
        )}
        {post.type === "music" && (
          <View style={styles.musicViz}>
            {[...Array(12)].map((_, i) => (
              <View
                key={i}
                style={[styles.musicBar, { backgroundColor: post.coverColor, height: 8 + Math.sin(i * 0.8) * 16 + 10 }]}
              />
            ))}
          </View>
        )}
        {post.type === "art" && (
          <View style={styles.artPreview}>
            {[...Array(6)].map((_, i) => (
              <View key={i} style={[styles.artDot, { backgroundColor: post.coverColor, opacity: 0.3 + i * 0.1, borderRadius: i * 4 }]} />
            ))}
            <Feather name="image" size={36} color={post.coverColor} style={{ position: "absolute" }} />
          </View>
        )}
        {post.type === "post" && (
          <View style={styles.postDecor}>
            <Feather name="edit-3" size={32} color={post.coverColor} style={{ opacity: 0.5 }} />
          </View>
        )}
      </View>

      {/* Content */}
      <View style={styles.postContent}>
        <Text style={[styles.postText, { color: colors.foreground }]}>{post.content}</Text>
        <View style={styles.tagsRow}>
          {post.tags.map((tag) => (
            <Text key={tag} style={[styles.tag, { color: colors.primary }]}>{tag}</Text>
          ))}
        </View>
      </View>

      {/* Actions */}
      <View style={[styles.postActions, { borderTopColor: colors.border }]}>
        <ActionBtn icon={post.liked ? "heart" : "heart"} label={post.likes.toLocaleString()} color={post.liked ? "#ef4444" : colors.mutedForeground} onPress={onLike} />
        <ActionBtn icon="message-circle" label={post.comments.toString()} color={colors.mutedForeground} onPress={() => Haptics.selectionAsync()} />
        <ActionBtn icon="share-2" label={post.shares.toString()} color={colors.mutedForeground} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)} />
        <ActionBtn icon="bookmark" label="Zapisz" color={colors.mutedForeground} onPress={() => Haptics.selectionAsync()} />
      </View>
    </View>
  );
}

function ActionBtn({ icon, label, color, onPress }: { icon: string; label: string; color: string; onPress: () => void }) {
  return (
    <TouchableOpacity style={styles.actionBtnInner} onPress={onPress}>
      <Feather name={icon as any} size={16} color={color} />
      <Text style={[styles.actionBtnLabel, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function ProfilesGrid({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={styles.profilesGrid}>
      {USER_PROFILES.map((profile) => (
        <TouchableOpacity
          key={profile.id}
          style={[styles.profileCard, { backgroundColor: colors.card, borderColor: profile.tierColor + "44" }]}
          onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
        >
          {/* Cover */}
          <View style={[styles.profileCover, { backgroundColor: profile.coverColor + "33" }]}>
            {profile.isOwner && <Text style={styles.profileCoverOwner}>👑</Text>}
          </View>
          {/* Avatar */}
          <View style={styles.profileAvatarWrap}>
            <View style={[styles.profileAvatar, { backgroundColor: profile.coverColor, borderColor: colors.background }]}>
              <Text style={styles.profileAvatarLetter}>{profile.avatar}</Text>
            </View>
            {profile.isVerified && (
              <View style={[styles.verifiedDot, { backgroundColor: colors.primary }]}>
                <Feather name="check" size={7} color="#000" />
              </View>
            )}
          </View>
          {/* Info */}
          <View style={styles.profileInfo}>
            <Text style={[styles.profileName, { color: colors.foreground }]}>{profile.name}</Text>
            <Text style={[styles.profileUsername, { color: colors.mutedForeground }]}>{profile.username}</Text>
            <View style={[styles.profileTierBadge, { backgroundColor: profile.tierColor + "22" }]}>
              <Text style={[styles.profileTierText, { color: profile.tierColor }]}>{profile.tier}</Text>
            </View>
            <View style={styles.profileStats}>
              <View style={styles.profileStat}>
                <Text style={[styles.profileStatVal, { color: colors.foreground }]}>{(profile.followers / 1000).toFixed(1)}K</Text>
                <Text style={[styles.profileStatLbl, { color: colors.mutedForeground }]}>obserwujący</Text>
              </View>
              <View style={styles.profileStat}>
                <Text style={[styles.profileStatVal, { color: colors.foreground }]}>{profile.posts}</Text>
                <Text style={[styles.profileStatLbl, { color: colors.mutedForeground }]}>posty</Text>
              </View>
            </View>
            <Text style={[styles.profileBio, { color: colors.mutedForeground }]} numberOfLines={2}>{profile.bio}</Text>
            {/* Specialties */}
            <View style={styles.specRow}>
              {profile.specialties.map((s) => (
                <View key={s} style={[styles.specChip, { backgroundColor: profile.tierColor + "18" }]}>
                  <Text style={[styles.specText, { color: profile.tierColor }]}>{s}</Text>
                </View>
              ))}
            </View>
            <TouchableOpacity style={[styles.followBtn, { backgroundColor: profile.tierColor }]}>
              <Text style={styles.followBtnText}>Obserwuj</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      ))}
    </View>
  );
}

function GalleryGrid({ colors }: { colors: ReturnType<typeof useColors> }) {
  const allColors = USER_PROFILES.flatMap((p) => p.gallery.map((c, i) => ({ color: c, user: p.name, id: `${p.id}-${i}` })));
  return (
    <View style={styles.galleryGrid}>
      {allColors.map((item) => (
        <TouchableOpacity
          key={item.id}
          style={[styles.galleryItem, { backgroundColor: item.color + "33" }]}
          onPress={() => Haptics.selectionAsync()}
        >
          <Feather name="image" size={22} color={item.color} />
          <Text style={[styles.galleryUser, { color: item.color }]} numberOfLines={1}>{item.user}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingBottom: 12, paddingTop: 4 },
  headerTitle: { fontSize: 20, fontWeight: "800" },
  addBtn: { width: 36, height: 36, borderRadius: 10, borderWidth: 1, alignItems: "center", justifyContent: "center" },
  mainTabRow: { flexDirection: "row", borderBottomWidth: 1, borderBottomColor: "#ffffff11", marginBottom: 14 },
  mainTab: { flex: 1, alignItems: "center", paddingVertical: 10 },
  mainTabText: { fontSize: 13, fontWeight: "500" },
  storiesScroll: { flexGrow: 0, marginBottom: 14 },
  storiesContent: { gap: 12, paddingRight: 8 },
  storyItem: { alignItems: "center", gap: 5, width: 60 },
  storyRing: { width: 58, height: 58, borderRadius: 29, borderWidth: 2.5, alignItems: "center", justifyContent: "center" },
  storyAvatar: { width: 48, height: 48, borderRadius: 24, alignItems: "center", justifyContent: "center" },
  storyLetter: { fontSize: 20, fontWeight: "800" },
  ownerCrown: { position: "absolute", top: -2, right: -2, width: 18, height: 18, borderRadius: 9, backgroundColor: "#f59e0b", alignItems: "center", justifyContent: "center" },
  storyName: { fontSize: 9, textAlign: "center" },
  filterRow: { paddingBottom: 12, gap: 7 },
  filterChip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 18, borderWidth: 1 },
  filterText: { fontSize: 11, fontWeight: "500" },
  postCard: { borderRadius: 14, borderWidth: 1, marginBottom: 12, overflow: "hidden" },
  postHeader: { flexDirection: "row", alignItems: "center", gap: 10, padding: 13 },
  postAvatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  postAvatarLetter: { fontSize: 17, fontWeight: "800" },
  postNameRow: { flexDirection: "row", alignItems: "center", gap: 7, marginBottom: 2 },
  postUser: { fontSize: 14, fontWeight: "700" },
  tierBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  tierText: { fontSize: 9, fontWeight: "800" },
  postTime: { fontSize: 11 },
  typeIcon: { padding: 8, borderRadius: 10, alignItems: "center", gap: 3 },
  reelDur: { fontSize: 8, fontWeight: "700" },
  postCover: { height: 130, alignItems: "center", justifyContent: "center", marginHorizontal: 13, marginBottom: 13, borderRadius: 10 },
  reelPlay: { alignItems: "center", gap: 6, padding: 20, borderRadius: 16 },
  reelLabel: { fontSize: 9, fontWeight: "900", letterSpacing: 1.5 },
  musicViz: { flexDirection: "row", alignItems: "flex-end", gap: 4, paddingHorizontal: 20 },
  musicBar: { width: 6, borderRadius: 3 },
  artPreview: { flexDirection: "row", gap: 8, alignItems: "center" },
  artDot: { width: 24, height: 24 },
  postDecor: { opacity: 0.5 },
  postContent: { paddingHorizontal: 13, paddingBottom: 10, gap: 8 },
  postText: { fontSize: 13, lineHeight: 19 },
  tagsRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  tag: { fontSize: 12, fontWeight: "600" },
  postActions: { flexDirection: "row", borderTopWidth: 1, paddingVertical: 8, paddingHorizontal: 8 },
  actionBtnInner: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 5 },
  actionBtnLabel: { fontSize: 11, fontWeight: "500" },
  profilesGrid: { gap: 12 },
  profileCard: { borderRadius: 14, borderWidth: 1, overflow: "hidden", marginBottom: 4 },
  profileCover: { height: 80, alignItems: "center", justifyContent: "center" },
  profileCoverOwner: { fontSize: 32 },
  profileAvatarWrap: { marginTop: -28, marginLeft: 16 },
  profileAvatar: { width: 56, height: 56, borderRadius: 28, borderWidth: 3, alignItems: "center", justifyContent: "center" },
  profileAvatarLetter: { fontSize: 22, fontWeight: "900", color: "#fff" },
  verifiedDot: { position: "absolute", bottom: 0, right: 0, width: 18, height: 18, borderRadius: 9, alignItems: "center", justifyContent: "center" },
  profileInfo: { padding: 14, paddingTop: 8, gap: 6 },
  profileName: { fontSize: 16, fontWeight: "800" },
  profileUsername: { fontSize: 12, marginTop: -4 },
  profileTierBadge: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 3, borderRadius: 6 },
  profileTierText: { fontSize: 10, fontWeight: "800" },
  profileStats: { flexDirection: "row", gap: 20 },
  profileStat: { alignItems: "center", gap: 1 },
  profileStatVal: { fontSize: 14, fontWeight: "800" },
  profileStatLbl: { fontSize: 10 },
  profileBio: { fontSize: 12, lineHeight: 17 },
  specRow: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  specChip: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 5 },
  specText: { fontSize: 10, fontWeight: "600" },
  followBtn: { borderRadius: 10, paddingVertical: 10, alignItems: "center", marginTop: 4 },
  followBtnText: { color: "#fff", fontSize: 13, fontWeight: "700" },
  galleryGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  galleryItem: { width: (W - 48) / 3, height: (W - 48) / 3, borderRadius: 10, alignItems: "center", justifyContent: "center", gap: 6 },
  galleryUser: { fontSize: 9, fontWeight: "600", textAlign: "center" },
});
