import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import { useColors } from "@/hooks/useColors";

type PostType = "post" | "art" | "music" | "reel";

const POST_TYPES: { key: PostType; label: string; icon: string; color: string; emoji: string }[] = [
  { key: "post",  label: "Post",   icon: "file-text", color: "#00d4ff", emoji: "📝" },
  { key: "art",   label: "Sztuka", icon: "image",     color: "#9333ea", emoji: "🎨" },
  { key: "music", label: "Muzyka", icon: "music",     color: "#e879f9", emoji: "🎵" },
  { key: "reel",  label: "Reel",   icon: "film",      color: "#10b981", emoji: "🎬" },
];

export default function ComposeScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const [postType, setPostType] = useState<PostType>("post");
  const [content, setContent] = useState("");
  const [tags, setTags] = useState("#rakersonix");
  const [image, setImage] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const activeType = POST_TYPES.find((t) => t.key === postType)!;

  const pickImage = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Brak uprawnień", "Zezwól na dostęp do galerii w ustawieniach urządzenia.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== "granted") {
      Alert.alert("Brak uprawnień", "Zezwól na dostęp do aparatu w ustawieniach urządzenia.");
      return;
    }
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [4, 3],
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setImage(result.assets[0].uri);
    }
  };

  const handlePublish = async () => {
    if (!content.trim()) {
      Alert.alert("Brak treści", "Napisz coś przed opublikowaniem.");
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setPublishing(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPublishing(false);
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    Alert.alert(
      "✅ Opublikowano!",
      "Twój post został opublikowany w Social Universe.",
      [{ text: "Super!", onPress: () => router.back() }]
    );
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <StarField />
      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 12, borderBottomColor: colors.border, backgroundColor: colors.background }]}>
        <TouchableOpacity
          style={[styles.cancelBtn, { backgroundColor: colors.card, borderColor: colors.border }]}
          onPress={() => router.back()}
        >
          <Feather name="x" size={18} color={colors.mutedForeground} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.foreground }]}>
          {activeType.emoji} Nowy {activeType.label}
        </Text>
        <TouchableOpacity
          style={[styles.publishBtn, { backgroundColor: publishing ? colors.primary + "77" : colors.primary, opacity: publishing ? 0.7 : 1 }]}
          onPress={handlePublish}
          disabled={publishing}
        >
          {publishing ? (
            <Text style={styles.publishText}>...</Text>
          ) : (
            <>
              <Feather name="send" size={14} color="#000" />
              <Text style={styles.publishText}>Publikuj</Text>
            </>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
        {/* Post Type Selector */}
        <View style={styles.typeRow}>
          {POST_TYPES.map((t) => (
            <TouchableOpacity
              key={t.key}
              style={[
                styles.typeChip,
                {
                  backgroundColor: postType === t.key ? t.color + "22" : colors.card,
                  borderColor: postType === t.key ? t.color : colors.border,
                },
              ]}
              onPress={() => { Haptics.selectionAsync(); setPostType(t.key); }}
            >
              <Feather name={t.icon as any} size={13} color={postType === t.key ? t.color : colors.mutedForeground} />
              <Text style={[styles.typeText, { color: postType === t.key ? t.color : colors.mutedForeground }, postType === t.key && { fontWeight: "700" }]}>
                {t.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Author Row */}
        <View style={styles.authorRow}>
          <View style={[styles.authorAvatar, { backgroundColor: "#f59e0b22", borderColor: "#f59e0b" }]}>
            <Text style={{ fontSize: 20 }}>👑</Text>
          </View>
          <View>
            <Text style={[styles.authorName, { color: colors.foreground }]}>Rakersonix</Text>
            <View style={[styles.legendChip, { backgroundColor: "#f59e0b22", borderColor: "#f59e0b55" }]}>
              <Text style={[styles.legendChipText, { color: "#f59e0b" }]}>LEGEND FOUNDER</Text>
            </View>
          </View>
        </View>

        {/* Content Input */}
        <TextInput
          style={[styles.contentInput, { color: colors.foreground, borderColor: activeType.color + "33", backgroundColor: colors.card }]}
          placeholder={`Co chcesz podzielić się z galaktyką? 🌌\n\nMożesz pisać o sztuce, muzyce, nowych projektach lub czymkolwiek, co chcesz...`}
          placeholderTextColor={colors.mutedForeground}
          multiline
          numberOfLines={8}
          value={content}
          onChangeText={setContent}
          textAlignVertical="top"
        />

        <Text style={[styles.charCount, { color: content.length > 450 ? "#ef4444" : colors.mutedForeground }]}>
          {content.length}/500 znaków
        </Text>

        {/* Image Section */}
        {image ? (
          <View style={styles.imagePreviewContainer}>
            <Image source={{ uri: image }} style={styles.imagePreview} resizeMode="cover" />
            <TouchableOpacity
              style={styles.removeImageBtn}
              onPress={() => { Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light); setImage(null); }}
            >
              <Feather name="x-circle" size={24} color="#ef4444" />
            </TouchableOpacity>
          </View>
        ) : (
          <View style={styles.imagePickerRow}>
            <TouchableOpacity
              style={[styles.imagePickerBtn, { backgroundColor: colors.card, borderColor: activeType.color + "44" }]}
              onPress={pickImage}
            >
              <Feather name="image" size={20} color={activeType.color} />
              <Text style={[styles.imagePickerText, { color: activeType.color }]}>Z galerii</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.imagePickerBtn, { backgroundColor: colors.card, borderColor: activeType.color + "44" }]}
              onPress={takePhoto}
            >
              <Feather name="camera" size={20} color={activeType.color} />
              <Text style={[styles.imagePickerText, { color: activeType.color }]}>Aparat</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Tags Input */}
        <View style={[styles.tagsContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="hash" size={14} color={colors.primary} />
          <TextInput
            style={[styles.tagsInput, { color: colors.primary }]}
            placeholder="#tagi #rakersonix #universe"
            placeholderTextColor={colors.mutedForeground}
            value={tags}
            onChangeText={setTags}
          />
        </View>

        {/* Tips */}
        <View style={[styles.tipCard, { backgroundColor: activeType.color + "11", borderColor: activeType.color + "33" }]}>
          <Feather name="info" size={12} color={activeType.color} />
          <Text style={[styles.tipText, { color: activeType.color + "bb" }]}>
            {postType === "post" && "Posty docierają do wszystkich obserwatorów natychmiast."}
            {postType === "art" && "Dzieła sztuki są promowane w Galaktycznym Rynku i Galerii."}
            {postType === "music" && "Muzyka trafia na playlisty i może być sprzedawana przez Kuźnię."}
            {postType === "reel" && "Reele mają 10× większy zasięg organiczny — idealne do promocji!"}
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: "row", alignItems: "center", gap: 12, paddingHorizontal: 16, paddingBottom: 12, borderBottomWidth: 1 },
  cancelBtn: { width: 36, height: 36, borderRadius: 18, alignItems: "center", justifyContent: "center", borderWidth: 1 },
  headerTitle: { flex: 1, fontSize: 16, fontWeight: "800", textAlign: "center" },
  publishBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  publishText: { fontSize: 13, fontWeight: "800", color: "#000" },
  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 60, gap: 14 },
  typeRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  typeChip: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 12, paddingVertical: 8, borderRadius: 20, borderWidth: 1.5 },
  typeText: { fontSize: 13 },
  authorRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  authorAvatar: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, alignItems: "center", justifyContent: "center" },
  authorName: { fontSize: 16, fontWeight: "800", marginBottom: 3 },
  legendChip: { alignSelf: "flex-start", paddingHorizontal: 8, paddingVertical: 2, borderRadius: 6, borderWidth: 1 },
  legendChipText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.5 },
  contentInput: { borderRadius: 14, borderWidth: 1.5, padding: 14, fontSize: 15, lineHeight: 22, minHeight: 160 },
  charCount: { fontSize: 11, textAlign: "right" },
  imagePreviewContainer: { position: "relative", borderRadius: 14, overflow: "hidden" },
  imagePreview: { width: "100%", height: 220, borderRadius: 14 },
  removeImageBtn: { position: "absolute", top: 10, right: 10, backgroundColor: "#000000bb", borderRadius: 14 },
  imagePickerRow: { flexDirection: "row", gap: 10 },
  imagePickerBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 14, borderWidth: 1.5, paddingVertical: 18 },
  imagePickerText: { fontSize: 14, fontWeight: "700" },
  tagsContainer: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 12, borderWidth: 1, paddingHorizontal: 12, paddingVertical: 2 },
  tagsInput: { flex: 1, fontSize: 14, paddingVertical: 10 },
  tipCard: { flexDirection: "row", alignItems: "flex-start", gap: 8, borderRadius: 10, borderWidth: 1, padding: 12 },
  tipText: { flex: 1, fontSize: 12, lineHeight: 18 },
});
