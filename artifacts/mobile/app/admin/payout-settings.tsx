import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StarField from "@/components/StarField";
import {
  maskEmail,
  maskIban,
  maskAccountId,
  usePayout,
  type PaymentMethodKey,
} from "@/context/PayoutContext";
import { useColors } from "@/hooks/useColors";

const METHOD_CONFIG = {
  paypal: { label: "PayPal", icon: "credit-card", color: "#003087" },
  bank: { label: "Bank Transfer", icon: "home", color: "#10b981" },
  stripe: { label: "Stripe", icon: "zap", color: "#635bff" },
};

export default function PayoutSettingsScreen() {
  const colors = useColors();
  const router = useRouter();
  const { payout, removeMethod, setDefaultMethod, verifyMethod, loading } = usePayout();

  const configuredCount = [payout.paypal, payout.bank, payout.stripe].filter(Boolean).length;

  const handleSetDefault = (method: PaymentMethodKey) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setDefaultMethod(method);
  };

  const handleRemove = (method: PaymentMethodKey) => {
    Alert.alert(
      "Usuń metodę płatności",
      `Czy na pewno chcesz usunąć ${METHOD_CONFIG[method].label}?`,
      [
        { text: "Anuluj", style: "cancel" },
        {
          text: "Usuń",
          style: "destructive",
          onPress: () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            removeMethod(method);
          },
        },
      ]
    );
  };

  const handleVerify = (method: PaymentMethodKey) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    verifyMethod(method);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
      >
        {/* Header Summary */}
        <View style={styles.summaryRow}>
          <SummaryBox label="Skonfigurowane" value={`${configuredCount}/3`} color={colors.primary} colors={colors} />
          <SummaryBox
            label="Domyślna"
            value={payout.defaultMethod ? METHOD_CONFIG[payout.defaultMethod].label : "Brak"}
            color={payout.defaultMethod ? "#10b981" : colors.mutedForeground}
            colors={colors}
          />
          <SummaryBox label="Audit Log" value={`${payout.auditLog.length}`} color="#f59e0b" colors={colors} />
        </View>

        {/* Security Notice */}
        <View style={[styles.securityBanner, { backgroundColor: "#10b98118", borderColor: "#10b98155" }]}>
          <Feather name="shield" size={14} color="#10b981" />
          <View style={{ flex: 1 }}>
            <Text style={[styles.secBannerTitle, { color: "#10b981" }]}>Secure Storage</Text>
            <Text style={[styles.secBannerSub, { color: colors.mutedForeground }]}>
              Dane przechowywane lokalnie z maskowaniem pól wrażliwych. Dostęp tylko dla Foundera.
            </Text>
          </View>
        </View>

        {/* Quick Nav */}
        <TouchableOpacity
          style={[styles.navCard, { backgroundColor: colors.card, borderColor: "#9333ea" + "55" }]}
          onPress={() => router.push("/admin/payout-methods")}
        >
          <View style={[styles.navIcon, { backgroundColor: "#9333ea22" }]}>
            <Feather name="edit-3" size={18} color="#9333ea" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.navTitle, { color: colors.foreground }]}>Edytuj metody płatności</Text>
            <Text style={[styles.navSub, { color: colors.mutedForeground }]}>
              Dodaj, edytuj lub usuń PayPal, Bank, Stripe
            </Text>
          </View>
          <Feather name="chevron-right" size={16} color="#9333ea" />
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.navCard, { backgroundColor: colors.card, borderColor: "#10b981" + "55" }]}
          onPress={() => router.push("/admin/founder-finance")}
        >
          <View style={[styles.navIcon, { backgroundColor: "#10b98122" }]}>
            <Feather name="trending-up" size={18} color="#10b981" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={[styles.navTitle, { color: colors.foreground }]}>Finance Dashboard</Text>
            <Text style={[styles.navSub, { color: colors.mutedForeground }]}>
              Przychody, historia wypłat, eksport raportów
            </Text>
          </View>
          <Feather name="chevron-right" size={16} color="#10b981" />
        </TouchableOpacity>

        {/* Method Status Cards */}
        <SectionHead title="METODY PŁATNOŚCI" icon="credit-card" color={colors.primary} colors={colors} />

        {/* PayPal */}
        <MethodCard
          method="paypal"
          label="PayPal"
          icon="credit-card"
          color="#003087"
          configured={!!payout.paypal}
          isDefault={payout.defaultMethod === "paypal"}
          verified={payout.paypal?.verified ?? false}
          summary={payout.paypal ? maskEmail(payout.paypal.email) : "Nie skonfigurowano"}
          status={payout.paypal?.accountStatus ?? null}
          colors={colors}
          onSetDefault={() => handleSetDefault("paypal")}
          onRemove={() => handleRemove("paypal")}
          onVerify={() => handleVerify("paypal")}
          onEdit={() => router.push("/admin/payout-methods")}
        />

        {/* Bank Transfer */}
        <MethodCard
          method="bank"
          label="Bank Transfer"
          icon="home"
          color="#10b981"
          configured={!!payout.bank}
          isDefault={payout.defaultMethod === "bank"}
          verified={payout.bank?.verified ?? false}
          summary={payout.bank ? maskIban(payout.bank.iban) : "Nie skonfigurowano"}
          status={payout.bank ? (payout.bank.verified ? "Active" : "Pending") : null}
          colors={colors}
          onSetDefault={() => handleSetDefault("bank")}
          onRemove={() => handleRemove("bank")}
          onVerify={() => handleVerify("bank")}
          onEdit={() => router.push("/admin/payout-methods")}
        />

        {/* Stripe */}
        <MethodCard
          method="stripe"
          label="Stripe"
          icon="zap"
          color="#635bff"
          configured={!!payout.stripe}
          isDefault={payout.defaultMethod === "stripe"}
          verified={payout.stripe?.verified ?? false}
          summary={payout.stripe ? maskAccountId(payout.stripe.accountId) : "Nie połączono"}
          status={payout.stripe ? (payout.stripe.connected ? "Active" : "Inactive") : null}
          colors={colors}
          onSetDefault={() => handleSetDefault("stripe")}
          onRemove={() => handleRemove("stripe")}
          onVerify={() => handleVerify("stripe")}
          onEdit={() => router.push("/admin/payout-methods")}
        />

        {/* Audit Log */}
        {payout.auditLog.length > 0 && (
          <>
            <SectionHead title="AUDIT LOG" icon="list" color="#f59e0b" colors={colors} />
            <View style={[styles.auditCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
              {payout.auditLog.slice(0, 8).map((entry) => (
                <View key={entry.id} style={styles.auditRow}>
                  <View style={[styles.auditDot, { backgroundColor: "#f59e0b" }]} />
                  <View style={{ flex: 1 }}>
                    <Text style={[styles.auditAction, { color: colors.foreground }]}>
                      {entry.action} — {entry.method}
                      {entry.field ? ` (${entry.field})` : ""}
                    </Text>
                    <Text style={[styles.auditTime, { color: colors.mutedForeground }]}>
                      {entry.timestamp}
                    </Text>
                  </View>
                </View>
              ))}
              {payout.auditLog.length > 8 && (
                <Text style={[styles.auditMore, { color: colors.mutedForeground }]}>
                  +{payout.auditLog.length - 8} wcześniejszych wpisów
                </Text>
              )}
            </View>
          </>
        )}
      </ScrollView>
    </View>
  );
}

function MethodCard({
  label,
  icon,
  color,
  configured,
  isDefault,
  verified,
  summary,
  status,
  colors,
  onSetDefault,
  onRemove,
  onVerify,
  onEdit,
}: {
  method: PaymentMethodKey;
  label: string;
  icon: string;
  color: string;
  configured: boolean;
  isDefault: boolean;
  verified: boolean;
  summary: string;
  status: string | null;
  colors: ReturnType<typeof useColors>;
  onSetDefault: () => void;
  onRemove: () => void;
  onVerify: () => void;
  onEdit: () => void;
}) {
  return (
    <View
      style={[
        styles.methodCard,
        {
          backgroundColor: colors.card,
          borderColor: configured ? color + "55" : colors.border,
          borderLeftColor: configured ? color : colors.border,
          borderLeftWidth: 3,
        },
      ]}
    >
      <View style={styles.methodTop}>
        <View style={[styles.methodIcon, { backgroundColor: color + "22" }]}>
          <Feather name={icon as any} size={18} color={color} />
        </View>
        <View style={{ flex: 1 }}>
          <View style={styles.methodLabelRow}>
            <Text style={[styles.methodLabel, { color: colors.foreground }]}>{label}</Text>
            {isDefault && (
              <View style={[styles.defaultBadge, { backgroundColor: "#10b98122" }]}>
                <Feather name="check-circle" size={10} color="#10b981" />
                <Text style={[styles.defaultText, { color: "#10b981" }]}>DOMYŚLNA</Text>
              </View>
            )}
            {verified && (
              <View style={[styles.verifiedBadge, { backgroundColor: color + "22" }]}>
                <Feather name="shield" size={10} color={color} />
                <Text style={[styles.verifiedText, { color }]}>ZWERYFIKOWANA</Text>
              </View>
            )}
          </View>
          <Text style={[styles.methodSummary, { color: configured ? colors.foreground : colors.mutedForeground }]}>
            {summary}
          </Text>
          {status && (
            <Text style={[styles.methodStatus, { color: status === "Active" ? "#10b981" : "#f59e0b" }]}>
              Status: {status}
            </Text>
          )}
        </View>
        {configured ? (
          <View style={[styles.configuredDot, { backgroundColor: "#10b981" }]} />
        ) : (
          <View style={[styles.configuredDot, { backgroundColor: colors.mutedForeground }]} />
        )}
      </View>

      {configured && (
        <View style={styles.methodActions}>
          <ActionBtn icon="edit-3" label="Edytuj" color={colors.primary} colors={colors} onPress={onEdit} />
          {!isDefault && (
            <ActionBtn icon="star" label="Ustaw domyślną" color="#f59e0b" colors={colors} onPress={onSetDefault} />
          )}
          {!verified && (
            <ActionBtn icon="shield" label="Weryfikuj" color="#10b981" colors={colors} onPress={onVerify} />
          )}
          <ActionBtn icon="trash-2" label="Usuń" color="#ef4444" colors={colors} onPress={onRemove} />
        </View>
      )}

      {!configured && (
        <TouchableOpacity
          style={[styles.addBtn, { borderColor: color + "55", backgroundColor: color + "11" }]}
          onPress={onEdit}
        >
          <Feather name="plus" size={14} color={color} />
          <Text style={[styles.addBtnText, { color }]}>Dodaj {label}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

function ActionBtn({
  icon,
  label,
  color,
  colors,
  onPress,
}: {
  icon: string;
  label: string;
  color: string;
  colors: ReturnType<typeof useColors>;
  onPress: () => void;
}) {
  return (
    <TouchableOpacity
      style={[styles.actionBtn, { backgroundColor: color + "18", borderColor: color + "44" }]}
      onPress={onPress}
    >
      <Feather name={icon as any} size={11} color={color} />
      <Text style={[styles.actionBtnText, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function SummaryBox({
  label,
  value,
  color,
  colors,
}: {
  label: string;
  value: string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.summaryBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.sumValue, { color }]}>{value}</Text>
      <Text style={[styles.sumLabel, { color: colors.mutedForeground }]}>{label}</Text>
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
      <View style={[styles.line, { backgroundColor: colors.border }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  summaryRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  summaryBox: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 10, alignItems: "center", gap: 4 },
  sumValue: { fontSize: 13, fontWeight: "800" },
  sumLabel: { fontSize: 9, fontWeight: "500", textAlign: "center" },
  securityBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    marginBottom: 14,
  },
  secBannerTitle: { fontSize: 12, fontWeight: "700", marginBottom: 2 },
  secBannerSub: { fontSize: 11, lineHeight: 16 },
  navCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
  },
  navIcon: { width: 40, height: 40, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  navTitle: { fontSize: 14, fontWeight: "700", marginBottom: 2 },
  navSub: { fontSize: 11 },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12, marginTop: 6 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  methodCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 10, gap: 12 },
  methodTop: { flexDirection: "row", alignItems: "flex-start", gap: 12 },
  methodIcon: { width: 42, height: 42, borderRadius: 11, alignItems: "center", justifyContent: "center" },
  methodLabelRow: { flexDirection: "row", alignItems: "center", gap: 6, flexWrap: "wrap", marginBottom: 3 },
  methodLabel: { fontSize: 15, fontWeight: "700" },
  defaultBadge: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  defaultText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.4 },
  verifiedBadge: { flexDirection: "row", alignItems: "center", gap: 3, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  verifiedText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.4 },
  methodSummary: { fontSize: 13, fontFamily: Platform.OS === "web" ? "monospace" : undefined, marginBottom: 2 },
  methodStatus: { fontSize: 11, fontWeight: "600" },
  configuredDot: { width: 8, height: 8, borderRadius: 4, marginTop: 4 },
  methodActions: { flexDirection: "row", gap: 6, flexWrap: "wrap" },
  actionBtn: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 7, borderWidth: 1 },
  actionBtnText: { fontSize: 11, fontWeight: "600" },
  addBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 9, borderWidth: 1, borderStyle: "dashed", paddingVertical: 12 },
  addBtnText: { fontSize: 13, fontWeight: "600" },
  auditCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 10 },
  auditRow: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  auditDot: { width: 6, height: 6, borderRadius: 3, marginTop: 5 },
  auditAction: { fontSize: 12, fontWeight: "600", marginBottom: 1 },
  auditTime: { fontSize: 10 },
  auditMore: { fontSize: 11, textAlign: "center", fontStyle: "italic" },
});
