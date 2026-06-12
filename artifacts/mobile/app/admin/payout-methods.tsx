import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useEffect, useState } from "react";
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
import StarField from "@/components/StarField";
import {
  usePayout,
  type BankSettings,
  type PaypalSettings,
  type StripeSettings,
} from "@/context/PayoutContext";
import { useColors } from "@/hooks/useColors";

type Section = "paypal" | "bank" | "stripe";

export default function PayoutMethodsScreen() {
  const colors = useColors();
  const { payout, savePaypal, saveBank, saveStripe, loading } = usePayout();
  const [activeSection, setActiveSection] = useState<Section>("paypal");

  const SECTIONS: { key: Section; label: string; icon: string; color: string }[] = [
    { key: "paypal", label: "PayPal", icon: "credit-card", color: "#003087" },
    { key: "bank", label: "Bank", icon: "home", color: "#10b981" },
    { key: "stripe", label: "Stripe", icon: "zap", color: "#635bff" },
  ];

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      keyboardVerticalOffset={88}
    >
      <StarField />

      {/* Section Tabs */}
      <View style={[styles.tabBar, { backgroundColor: colors.muted, borderColor: colors.border }]}>
        {SECTIONS.map((s) => {
          const active = activeSection === s.key;
          const configured =
            s.key === "paypal" ? !!payout.paypal : s.key === "bank" ? !!payout.bank : !!payout.stripe;
          return (
            <TouchableOpacity
              key={s.key}
              style={[styles.tab, active && { backgroundColor: colors.card }]}
              onPress={() => {
                Haptics.selectionAsync();
                setActiveSection(s.key);
              }}
            >
              <Feather
                name={s.icon as any}
                size={14}
                color={active ? s.color : colors.mutedForeground}
              />
              <Text
                style={[
                  styles.tabText,
                  { color: active ? s.color : colors.mutedForeground },
                  active && { fontWeight: "700" },
                ]}
              >
                {s.label}
              </Text>
              {configured && (
                <View style={[styles.configDot, { backgroundColor: "#10b981" }]} />
              )}
            </TouchableOpacity>
          );
        })}
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
        keyboardShouldPersistTaps="handled"
      >
        {activeSection === "paypal" && (
          <PaypalForm
            initial={payout.paypal}
            onSave={savePaypal}
            colors={colors}
          />
        )}
        {activeSection === "bank" && (
          <BankForm
            initial={payout.bank}
            onSave={saveBank}
            colors={colors}
          />
        )}
        {activeSection === "stripe" && (
          <StripeForm
            initial={payout.stripe}
            onSave={saveStripe}
            colors={colors}
          />
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

/* ─── PayPal Form ─── */
function PaypalForm({
  initial,
  onSave,
  colors,
}: {
  initial: PaypalSettings | null;
  onSave: (d: PaypalSettings) => Promise<void>;
  colors: ReturnType<typeof useColors>;
}) {
  const [email, setEmail] = useState(initial?.email ?? "");
  const [showField, setShowField] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setEmail(initial?.email ?? "");
  }, [initial]);

  const isValid = email.includes("@") && email.includes(".");

  const handleSave = async () => {
    if (!isValid) {
      Alert.alert("Błąd", "Podaj prawidłowy adres email PayPal.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaving(true);
    await onSave({
      email,
      verified: initial?.verified ?? false,
      accountStatus: initial?.accountStatus ?? "Pending",
    });
    setSaving(false);
    Alert.alert("Zapisano", "Ustawienia PayPal zostały zapisane.");
  };

  return (
    <View style={styles.formCard(colors)}>
      <FormHeader icon="credit-card" title="PayPal" color="#003087" configured={!!initial} colors={colors} />

      <SecurityNote colors={colors} />

      <View style={styles.fieldGroup}>
        <FieldLabel label="PayPal Email" required colors={colors} />
        <View style={styles.inputRow}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.foreground,
                flex: 1,
              },
            ]}
            value={showField ? email : (email ? "•".repeat(Math.min(email.length, 20)) : "")}
            onChangeText={setEmail}
            placeholder="twoj@email.com"
            placeholderTextColor={colors.mutedForeground}
            keyboardType="email-address"
            autoCapitalize="none"
            editable={showField}
          />
          <TouchableOpacity
            style={[styles.eyeBtn, { backgroundColor: colors.muted }]}
            onPress={() => setShowField((v) => !v)}
          >
            <Feather name={showField ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
      </View>

      {initial && (
        <View style={styles.statusRow}>
          <StatusChip label={`Status: ${initial.accountStatus}`} color={initial.accountStatus === "Active" ? "#10b981" : "#f59e0b"} />
          <StatusChip label={initial.verified ? "✓ Zweryfikowane" : "Oczekuje weryfikacji"} color={initial.verified ? "#10b981" : "#f59e0b"} />
        </View>
      )}

      <SaveBtn label={initial ? "Zapisz zmiany" : "Dodaj PayPal"} onPress={handleSave} saving={saving} colors={colors} />
    </View>
  );
}

/* ─── Bank Form ─── */
function BankForm({
  initial,
  onSave,
  colors,
}: {
  initial: BankSettings | null;
  onSave: (d: BankSettings) => Promise<void>;
  colors: ReturnType<typeof useColors>;
}) {
  const [holderName, setHolderName] = useState(initial?.holderName ?? "");
  const [iban, setIban] = useState(initial?.iban ?? "");
  const [swift, setSwift] = useState(initial?.swift ?? "");
  const [bankName, setBankName] = useState(initial?.bankName ?? "");
  const [country, setCountry] = useState(initial?.country ?? "");
  const [showSensitive, setShowSensitive] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setHolderName(initial?.holderName ?? "");
    setIban(initial?.iban ?? "");
    setSwift(initial?.swift ?? "");
    setBankName(initial?.bankName ?? "");
    setCountry(initial?.country ?? "");
  }, [initial]);

  const isValid = holderName.trim() && iban.trim() && swift.trim();

  const handleSave = async () => {
    if (!isValid) {
      Alert.alert("Błąd", "Wypełnij wymagane pola: Imię i nazwisko, IBAN, SWIFT.");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaving(true);
    await onSave({
      holderName,
      iban: iban.replace(/\s/g, ""),
      swift: swift.toUpperCase(),
      bankName,
      country,
      verified: initial?.verified ?? false,
    });
    setSaving(false);
    Alert.alert("Zapisano", "Dane konta bankowego zostały zapisane.");
  };

  const mask = (v: string) =>
    showSensitive ? v : v ? "•".repeat(Math.min(v.replace(/\s/g, "").length, 20)) : "";

  return (
    <View style={styles.formCard(colors)}>
      <FormHeader icon="home" title="Bank Transfer" color="#10b981" configured={!!initial} colors={colors} />
      <SecurityNote colors={colors} />

      <View style={styles.fieldGroup}>
        <FieldLabel label="Imię i Nazwisko posiadacza konta" required colors={colors} />
        <TextInput
          style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }]}
          value={holderName}
          onChangeText={setHolderName}
          placeholder="Jan Kowalski"
          placeholderTextColor={colors.mutedForeground}
          autoCapitalize="words"
        />
      </View>

      <View style={styles.fieldGroup}>
        <View style={styles.labelRow}>
          <FieldLabel label="IBAN" required colors={colors} />
          <TouchableOpacity onPress={() => setShowSensitive((v) => !v)}>
            <Feather name={showSensitive ? "eye-off" : "eye"} size={14} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
        <TextInput
          style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground, fontFamily: Platform.OS === "web" ? "monospace" : undefined }]}
          value={showSensitive ? iban : mask(iban)}
          onChangeText={setIban}
          placeholder="PL00 0000 0000 0000 0000 0000 0000"
          placeholderTextColor={colors.mutedForeground}
          autoCapitalize="characters"
          editable={showSensitive || !iban}
        />
      </View>

      <View style={styles.fieldGroup}>
        <FieldLabel label="SWIFT / BIC" required colors={colors} />
        <TextInput
          style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }]}
          value={swift}
          onChangeText={setSwift}
          placeholder="PKOPPLPW"
          placeholderTextColor={colors.mutedForeground}
          autoCapitalize="characters"
        />
      </View>

      <View style={styles.rowFields}>
        <View style={[styles.fieldGroup, { flex: 1 }]}>
          <FieldLabel label="Nazwa banku" colors={colors} />
          <TextInput
            style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }]}
            value={bankName}
            onChangeText={setBankName}
            placeholder="PKO Bank Polski"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
        <View style={[styles.fieldGroup, { flex: 1 }]}>
          <FieldLabel label="Kraj" colors={colors} />
          <TextInput
            style={[styles.input, { backgroundColor: colors.input, borderColor: colors.border, color: colors.foreground }]}
            value={country}
            onChangeText={setCountry}
            placeholder="Polska"
            placeholderTextColor={colors.mutedForeground}
          />
        </View>
      </View>

      {initial && (
        <View style={styles.statusRow}>
          <StatusChip label={initial.verified ? "✓ Zweryfikowane" : "Oczekuje weryfikacji"} color={initial.verified ? "#10b981" : "#f59e0b"} />
        </View>
      )}

      <SaveBtn label={initial ? "Zapisz zmiany" : "Dodaj konto bankowe"} onPress={handleSave} saving={saving} colors={colors} />
    </View>
  );
}

/* ─── Stripe Form ─── */
function StripeForm({
  initial,
  onSave,
  colors,
}: {
  initial: StripeSettings | null;
  onSave: (d: StripeSettings) => Promise<void>;
  colors: ReturnType<typeof useColors>;
}) {
  const [accountId, setAccountId] = useState(initial?.accountId ?? "");
  const [showField, setShowField] = useState(false);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setAccountId(initial?.accountId ?? "");
  }, [initial]);

  const isValid = accountId.trim().length >= 6;

  const handleConnect = async () => {
    if (!isValid) {
      Alert.alert("Błąd", "Podaj prawidłowe Stripe Account ID (min. 6 znaków).");
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setSaving(true);
    await onSave({
      accountId,
      verified: initial?.verified ?? false,
      connected: true,
    });
    setSaving(false);
    Alert.alert("Połączono", "Konto Stripe zostało połączone.");
  };

  return (
    <View style={styles.formCard(colors)}>
      <FormHeader icon="zap" title="Stripe" color="#635bff" configured={!!initial} colors={colors} />
      <SecurityNote colors={colors} />

      <View style={styles.fieldGroup}>
        <FieldLabel label="Stripe Connected Account ID" required colors={colors} />
        <View style={styles.inputRow}>
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                borderColor: colors.border,
                color: colors.foreground,
                flex: 1,
                fontFamily: Platform.OS === "web" ? "monospace" : undefined,
              },
            ]}
            value={showField ? accountId : (accountId ? "acct_" + "•".repeat(12) : "")}
            onChangeText={setAccountId}
            placeholder="acct_1234567890"
            placeholderTextColor={colors.mutedForeground}
            autoCapitalize="none"
            editable={showField}
          />
          <TouchableOpacity
            style={[styles.eyeBtn, { backgroundColor: colors.muted }]}
            onPress={() => setShowField((v) => !v)}
          >
            <Feather name={showField ? "eye-off" : "eye"} size={16} color={colors.mutedForeground} />
          </TouchableOpacity>
        </View>
        <Text style={[styles.fieldHint, { color: colors.mutedForeground }]}>
          Format: acct_XXXXXXXXXXXXXXXX
        </Text>
      </View>

      {initial && (
        <View style={styles.statusRow}>
          <StatusChip label={initial.connected ? "✓ Połączono" : "Rozłączono"} color={initial.connected ? "#10b981" : "#ef4444"} />
          <StatusChip label={initial.verified ? "✓ Zweryfikowane" : "Oczekuje weryfikacji"} color={initial.verified ? "#10b981" : "#f59e0b"} />
        </View>
      )}

      <SaveBtn
        label={initial?.connected ? "Zaktualizuj połączenie" : "Połącz Stripe"}
        onPress={handleConnect}
        saving={saving}
        colors={colors}
        color="#635bff"
      />
    </View>
  );
}

/* ─── Shared sub-components ─── */
function FormHeader({
  icon,
  title,
  color,
  configured,
  colors,
}: {
  icon: string;
  title: string;
  color: string;
  configured: boolean;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={stylesShared.formHeader}>
      <View style={[stylesShared.formHeaderIcon, { backgroundColor: color + "22" }]}>
        <Feather name={icon as any} size={20} color={color} />
      </View>
      <View>
        <Text style={[stylesShared.formTitle, { color: colors.foreground }]}>{title}</Text>
        <Text style={[stylesShared.formConfigured, { color: configured ? "#10b981" : colors.mutedForeground }]}>
          {configured ? "✓ Skonfigurowane" : "Nie skonfigurowane"}
        </Text>
      </View>
    </View>
  );
}

function SecurityNote({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[stylesShared.secNote, { backgroundColor: "#f59e0b12", borderColor: "#f59e0b33" }]}>
      <Feather name="lock" size={11} color="#f59e0b" />
      <Text style={[stylesShared.secNoteText, { color: colors.mutedForeground }]}>
        Dane są przechowywane lokalnie. Pola wrażliwe są maskowane. Dostęp tylko Admin.
      </Text>
    </View>
  );
}

function FieldLabel({
  label,
  required,
  colors,
}: {
  label: string;
  required?: boolean;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <Text style={[stylesShared.fieldLabel, { color: colors.mutedForeground }]}>
      {label}
      {required && <Text style={{ color: "#ef4444" }}> *</Text>}
    </Text>
  );
}

function StatusChip({ label, color }: { label: string; color: string }) {
  return (
    <View style={[stylesShared.statusChip, { backgroundColor: color + "22" }]}>
      <Text style={[stylesShared.statusChipText, { color }]}>{label}</Text>
    </View>
  );
}

function SaveBtn({
  label,
  onPress,
  saving,
  colors,
  color,
}: {
  label: string;
  onPress: () => void;
  saving: boolean;
  colors: ReturnType<typeof useColors>;
  color?: string;
}) {
  const btnColor = color ?? colors.primary;
  return (
    <TouchableOpacity
      style={[stylesShared.saveBtn, { backgroundColor: btnColor }]}
      onPress={onPress}
      disabled={saving}
    >
      <Feather name={saving ? "loader" : "save"} size={16} color="#fff" />
      <Text style={stylesShared.saveBtnText}>{saving ? "Zapisywanie..." : label}</Text>
    </TouchableOpacity>
  );
}

/* ─── Styles ─── */
const styles = StyleSheet.create({
  container: { flex: 1 },
  tabBar: {
    flexDirection: "row",
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    padding: 4,
    gap: 2,
    marginBottom: 14,
  },
  tab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 9, borderRadius: 9, gap: 5 },
  tabText: { fontSize: 12, fontWeight: "600" },
  configDot: { width: 6, height: 6, borderRadius: 3 },
  scroll: { paddingHorizontal: 16 },
  formCard: (colors: ReturnType<typeof useColors>) => ({
    backgroundColor: colors.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 16,
    gap: 14,
  } as object),
  fieldGroup: { gap: 6 },
  labelRow: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  inputRow: { flexDirection: "row", gap: 8 },
  input: {
    borderRadius: 10,
    borderWidth: 1,
    paddingHorizontal: 13,
    paddingVertical: Platform.OS === "ios" ? 13 : 10,
    fontSize: 14,
  },
  eyeBtn: { width: 44, height: 44, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  rowFields: { flexDirection: "row", gap: 10 },
  statusRow: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  fieldHint: { fontSize: 10, marginTop: 2 },
});

const stylesShared = StyleSheet.create({
  formHeader: { flexDirection: "row", alignItems: "center", gap: 12 },
  formHeaderIcon: { width: 46, height: 46, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  formTitle: { fontSize: 17, fontWeight: "800" },
  formConfigured: { fontSize: 11, marginTop: 2 },
  secNote: { flexDirection: "row", alignItems: "flex-start", gap: 8, padding: 10, borderRadius: 8, borderWidth: 1 },
  secNoteText: { fontSize: 11, flex: 1, lineHeight: 16 },
  fieldLabel: { fontSize: 12, fontWeight: "600" },
  statusChip: { paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6 },
  statusChipText: { fontSize: 11, fontWeight: "700" },
  saveBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, paddingVertical: 14, borderRadius: 12 },
  saveBtnText: { color: "#fff", fontSize: 15, fontWeight: "700" },
});
