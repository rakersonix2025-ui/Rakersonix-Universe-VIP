import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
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
import { useAuth } from "@/context/AuthContext";
import { useColors } from "@/hooks/useColors";

export default function LoginScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { login } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Błąd", "Wypełnij email i hasło.");
      return;
    }
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setLoading(true);
    const result = await login(email.trim(), password);
    setLoading(false);
    if (result.ok) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      router.replace("/admin/owner-panel");
    } else {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Dostęp odmówiony", result.error ?? "Nieprawidłowe dane logowania.");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <LinearGradient
        colors={["#f59e0b08", "#08080f"]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 40, paddingBottom: insets.bottom + 40 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo */}
          <View style={styles.logoArea}>
            <View style={[styles.logoRing, { borderColor: "#f59e0b55" }]}>
              <View style={[styles.logoBg, { backgroundColor: "#f59e0b18" }]}>
                <Text style={styles.logoEmoji}>👑</Text>
              </View>
            </View>
            <Text style={[styles.appName, { color: colors.foreground }]}>RAKERSONIX</Text>
            <Text style={[styles.appSub, { color: "#f59e0b" }]}>OWNER PANEL</Text>
            <Text style={[styles.appDesc, { color: colors.mutedForeground }]}>
              Tylko właściciel ma dostęp do panelu administracyjnego
            </Text>
          </View>

          {/* Login Card */}
          <View style={[styles.card, { backgroundColor: colors.card, borderColor: "#f59e0b44" }]}>
            <View style={[styles.cardHeader, { borderBottomColor: colors.border }]}>
              <Feather name="shield" size={16} color="#f59e0b" />
              <Text style={[styles.cardTitle, { color: colors.foreground }]}>
                Logowanie właściciela
              </Text>
            </View>

            {/* Email */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>Email właściciela</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.input, borderColor: colors.border }]}>
                <Feather name="mail" size={16} color={colors.mutedForeground} style={{ marginLeft: 12 }} />
                <TextInput
                  style={[styles.input, { color: colors.foreground }]}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="rakersonix77@gmail.com"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </View>
            </View>

            {/* Password */}
            <View style={styles.fieldGroup}>
              <Text style={[styles.label, { color: colors.mutedForeground }]}>Hasło</Text>
              <View style={[styles.inputWrap, { backgroundColor: colors.input, borderColor: colors.border }]}>
                <Feather name="lock" size={16} color={colors.mutedForeground} style={{ marginLeft: 12 }} />
                <TextInput
                  style={[styles.input, { color: colors.foreground }]}
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor={colors.mutedForeground}
                  secureTextEntry={!showPass}
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <TouchableOpacity
                  style={{ padding: 12 }}
                  onPress={() => setShowPass((v) => !v)}
                >
                  <Feather name={showPass ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
                </TouchableOpacity>
              </View>
            </View>

            {/* Login Button */}
            <TouchableOpacity
              style={[styles.loginBtn, { opacity: loading ? 0.7 : 1 }]}
              onPress={handleLogin}
              disabled={loading}
            >
              <LinearGradient
                colors={["#f59e0b", "#d97706"]}
                style={styles.loginBtnGradient}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <Feather name={loading ? "loader" : "log-in"} size={18} color="#000" />
                <Text style={styles.loginBtnText}>
                  {loading ? "Logowanie..." : "Zaloguj jako właściciel"}
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            {/* Security notice */}
            <View style={[styles.secNote, { backgroundColor: "#10b98112", borderColor: "#10b98133" }]}>
              <Feather name="shield" size={12} color="#10b981" />
              <Text style={[styles.secNoteText, { color: colors.mutedForeground }]}>
                Dostęp zabezpieczony. Tylko właściciel rakersonix77@gmail.com może się zalogować.
              </Text>
            </View>
          </View>

          {/* Back button */}
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Feather name="arrow-left" size={14} color={colors.mutedForeground} />
            <Text style={[styles.backBtnText, { color: colors.mutedForeground }]}>
              Wróć do aplikacji
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 24, alignItems: "stretch" },
  logoArea: { alignItems: "center", marginBottom: 40, gap: 10 },
  logoRing: { width: 100, height: 100, borderRadius: 50, borderWidth: 2, alignItems: "center", justifyContent: "center", marginBottom: 8 },
  logoBg: { width: 82, height: 82, borderRadius: 41, alignItems: "center", justifyContent: "center" },
  logoEmoji: { fontSize: 40 },
  appName: { fontSize: 28, fontWeight: "900", letterSpacing: 4 },
  appSub: { fontSize: 13, fontWeight: "800", letterSpacing: 3 },
  appDesc: { fontSize: 12, textAlign: "center", lineHeight: 18, marginTop: 4 },
  card: { borderRadius: 16, borderWidth: 1.5, overflow: "hidden", marginBottom: 20 },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 8, padding: 16, borderBottomWidth: 1 },
  cardTitle: { fontSize: 15, fontWeight: "700" },
  fieldGroup: { padding: 16, paddingBottom: 0, gap: 7 },
  label: { fontSize: 12, fontWeight: "600" },
  inputWrap: { flexDirection: "row", alignItems: "center", borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  input: { flex: 1, paddingVertical: Platform.OS === "ios" ? 14 : 11, paddingHorizontal: 10, fontSize: 15 },
  loginBtn: { margin: 16, borderRadius: 12, overflow: "hidden" },
  loginBtnGradient: { flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 15, gap: 10 },
  loginBtnText: { color: "#000", fontSize: 16, fontWeight: "800" },
  secNote: { flexDirection: "row", alignItems: "flex-start", gap: 8, margin: 16, marginTop: 0, padding: 10, borderRadius: 8, borderWidth: 1 },
  secNoteText: { fontSize: 11, flex: 1, lineHeight: 16 },
  backBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 16 },
  backBtnText: { fontSize: 13 },
});
