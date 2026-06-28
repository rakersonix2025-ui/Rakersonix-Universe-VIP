import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Modal,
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
import {
  OWNER_BALANCE,
  BALANCE_TRANSACTIONS,
  type BalanceTransaction,
} from "@/data/admin";
import { useColors } from "@/hooks/useColors";

type WithdrawCategory = "sales" | "donations" | "investors" | "general" | "all";

const CATEGORY_CONFIG: Record<WithdrawCategory, { label: string; color: string; icon: string; emoji: string }> = {
  all:       { label: "Całe Saldo",      color: "#f59e0b", icon: "credit-card", emoji: "💰" },
  sales:     { label: "Sprzedaż",        color: "#10b981", icon: "shopping-bag", emoji: "🛒" },
  donations: { label: "Datki",           color: "#9333ea", icon: "heart",        emoji: "❤️" },
  investors: { label: "Inwestorzy",      color: "#00d4ff", icon: "briefcase",    emoji: "📈" },
  general:   { label: "Ogólne",          color: "#ff6b35", icon: "box",          emoji: "📦" },
};

const TX_TYPE_COLORS: Record<BalanceTransaction["type"], string> = {
  sale:       "#10b981",
  donation:   "#9333ea",
  investor:   "#00d4ff",
  withdrawal: "#ef4444",
  refund:     "#f59e0b",
  fee:        "#6b7280",
};

const TX_TYPE_ICONS: Record<BalanceTransaction["type"], string> = {
  sale:       "shopping-bag",
  donation:   "heart",
  investor:   "briefcase",
  withdrawal: "arrow-up-right",
  refund:     "rotate-ccw",
  fee:        "minus-circle",
};

export default function BalanceScreen() {
  const colors = useColors();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const [withdrawModal, setWithdrawModal] = useState(false);
  const [withdrawCategory, setWithdrawCategory] = useState<WithdrawCategory>("all");
  const [withdrawAmount, setWithdrawAmount] = useState("");
  const [withdrawMethod, setWithdrawMethod] = useState<"paypal" | "bank" | "stripe">("paypal");

  const bal = OWNER_BALANCE;

  const getCategoryBalance = (cat: WithdrawCategory) => {
    if (cat === "all") return bal.total;
    if (cat === "sales") return bal.sales;
    if (cat === "donations") return bal.donations;
    if (cat === "investors") return bal.investors;
    return bal.general;
  };

  const openWithdraw = (cat: WithdrawCategory) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
    setWithdrawCategory(cat);
    setWithdrawAmount("");
    setWithdrawModal(true);
  };

  const confirmWithdraw = () => {
    const amount = parseFloat(withdrawAmount);
    const max = getCategoryBalance(withdrawCategory);
    if (!amount || amount <= 0 || amount > max) {
      Alert.alert("Błąd", `Podaj kwotę od €1 do €${max.toFixed(2)}`);
      return;
    }
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setWithdrawModal(false);
    Alert.alert(
      "✅ Wypłata zlecona",
      `€${amount.toFixed(2)} z "${CATEGORY_CONFIG[withdrawCategory].label}" zostanie przelane na ${withdrawMethod === "paypal" ? "PayPal" : withdrawMethod === "bank" ? "Konto Bankowe" : "Stripe"} w ciągu 1-3 dni roboczych.`,
      [{ text: "OK", style: "default" }]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: Platform.OS === "web" ? 40 : 60 },
        ]}
      >
        {/* Total Balance Hero */}
        <LinearGradient
          colors={["#1a1200", "#2d1f00", "#1a1200"]}
          style={[styles.heroCard, { borderColor: "#f59e0b55" }]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={styles.heroTop}>
            <View style={[styles.heroIcon, { backgroundColor: "#f59e0b22" }]}>
              <Text style={{ fontSize: 28 }}>💰</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.heroLabel}>GŁÓWNE SALDO</Text>
              <Text style={styles.heroAmount}>€{bal.total.toLocaleString("pl-PL", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</Text>
              <Text style={styles.heroSub}>Ostatnia wypłata: €{bal.lastWithdrawal.toLocaleString()} · {bal.lastWithdrawalDate}</Text>
            </View>
          </View>
          <TouchableOpacity
            style={[styles.mainWithdrawBtn, { backgroundColor: "#f59e0b" }]}
            onPress={() => openWithdraw("all")}
          >
            <Feather name="arrow-up-right" size={18} color="#000" />
            <Text style={styles.mainWithdrawText}>WYPŁAĆ CAŁE SALDO</Text>
          </TouchableOpacity>
          <View style={[styles.pendingRow, { borderTopColor: "#f59e0b22" }]}>
            <View style={[styles.pendingDot, { backgroundColor: "#f59e0b" }]} />
            <Text style={[styles.pendingText, { color: "#f59e0b99" }]}>
              €{bal.pendingWithdrawal.toLocaleString()} oczekuje na wypłatę
            </Text>
          </View>
        </LinearGradient>

        {/* Category Balance Cards */}
        <Text style={[styles.sectionTitle, { color: colors.mutedForeground }]}>ŹRÓDŁA SALDA</Text>

        {(["sales", "donations", "investors", "general"] as const).map((cat) => {
          const cfg = CATEGORY_CONFIG[cat];
          const amount = getCategoryBalance(cat);
          const percent = ((amount / bal.total) * 100).toFixed(1);
          return (
            <View
              key={cat}
              style={[styles.catCard, { backgroundColor: colors.card, borderColor: cfg.color + "44" }]}
            >
              <LinearGradient
                colors={[cfg.color + "18", cfg.color + "06"]}
                style={StyleSheet.absoluteFill}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              />
              <View style={[styles.catIcon, { backgroundColor: cfg.color + "22" }]}>
                <Text style={{ fontSize: 20 }}>{cfg.emoji}</Text>
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.catLabel, { color: colors.foreground }]}>{cfg.label}</Text>
                <View style={styles.catBar}>
                  <View style={[styles.catBarFill, { width: `${percent}%` as any, backgroundColor: cfg.color }]} />
                </View>
                <Text style={[styles.catPercent, { color: colors.mutedForeground }]}>{percent}% całości</Text>
              </View>
              <View style={styles.catRight}>
                <Text style={[styles.catAmount, { color: cfg.color }]}>
                  €{amount.toLocaleString("pl-PL", { minimumFractionDigits: 2 })}
                </Text>
                <TouchableOpacity
                  style={[styles.catWithdrawBtn, { backgroundColor: cfg.color + "22", borderColor: cfg.color + "55" }]}
                  onPress={() => openWithdraw(cat)}
                >
                  <Feather name="arrow-up-right" size={12} color={cfg.color} />
                  <Text style={[styles.catWithdrawText, { color: cfg.color }]}>Wypłać</Text>
                </TouchableOpacity>
              </View>
            </View>
          );
        })}

        {/* Transaction History */}
        <Text style={[styles.sectionTitle, { color: colors.mutedForeground, marginTop: 8 }]}>HISTORIA TRANSAKCJI</Text>

        {BALANCE_TRANSACTIONS.map((tx) => {
          const txColor = TX_TYPE_COLORS[tx.type];
          const txIcon = TX_TYPE_ICONS[tx.type];
          const isNeg = tx.amount < 0;
          return (
            <View
              key={tx.id}
              style={[styles.txCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            >
              <View style={[styles.txIcon, { backgroundColor: txColor + "22" }]}>
                <Feather name={txIcon as any} size={14} color={txColor} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[styles.txDesc, { color: colors.foreground }]} numberOfLines={1}>{tx.description}</Text>
                <Text style={[styles.txMeta, { color: colors.mutedForeground }]}>
                  {tx.from} · {tx.date}
                </Text>
              </View>
              <View style={styles.txRight}>
                <Text style={[styles.txAmount, { color: isNeg ? "#ef4444" : "#10b981" }]}>
                  {isNeg ? "" : "+"}{tx.amount.toFixed(2)}€
                </Text>
                <View style={[styles.txStatus, { backgroundColor: tx.status === "completed" ? "#10b98122" : "#f59e0b22" }]}>
                  <Text style={[styles.txStatusText, { color: tx.status === "completed" ? "#10b981" : "#f59e0b" }]}>
                    {tx.status === "completed" ? "✓" : "…"}
                  </Text>
                </View>
              </View>
            </View>
          );
        })}
      </ScrollView>

      {/* Withdraw Modal */}
      <Modal visible={withdrawModal} transparent animationType="slide" onRequestClose={() => setWithdrawModal(false)}>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { backgroundColor: colors.card, borderColor: CATEGORY_CONFIG[withdrawCategory].color + "66" }]}>
            <View style={styles.modalHeader}>
              <Text style={[styles.modalTitle, { color: colors.foreground }]}>
                {CATEGORY_CONFIG[withdrawCategory].emoji} Wypłata z "{CATEGORY_CONFIG[withdrawCategory].label}"
              </Text>
              <TouchableOpacity onPress={() => setWithdrawModal(false)}>
                <Feather name="x" size={20} color={colors.mutedForeground} />
              </TouchableOpacity>
            </View>

            <Text style={[styles.modalAvail, { color: colors.mutedForeground }]}>
              Dostępne: <Text style={{ color: CATEGORY_CONFIG[withdrawCategory].color, fontWeight: "800" }}>
                €{getCategoryBalance(withdrawCategory).toLocaleString("pl-PL", { minimumFractionDigits: 2 })}
              </Text>
            </Text>

            <TextInput
              style={[styles.modalInput, { color: colors.foreground, borderColor: CATEGORY_CONFIG[withdrawCategory].color + "66", backgroundColor: colors.background }]}
              placeholder="Kwota np. 500.00"
              placeholderTextColor={colors.mutedForeground}
              keyboardType="decimal-pad"
              value={withdrawAmount}
              onChangeText={setWithdrawAmount}
            />

            <Text style={[styles.modalLabel, { color: colors.mutedForeground }]}>Metoda wypłaty:</Text>
            <View style={styles.methodRow}>
              {(["paypal", "bank", "stripe"] as const).map((m) => (
                <TouchableOpacity
                  key={m}
                  style={[styles.methodChip, {
                    backgroundColor: withdrawMethod === m ? CATEGORY_CONFIG[withdrawCategory].color + "22" : colors.background,
                    borderColor: withdrawMethod === m ? CATEGORY_CONFIG[withdrawCategory].color : colors.border,
                  }]}
                  onPress={() => setWithdrawMethod(m)}
                >
                  <Text style={[styles.methodText, { color: withdrawMethod === m ? CATEGORY_CONFIG[withdrawCategory].color : colors.mutedForeground }]}>
                    {m === "paypal" ? "💳 PayPal" : m === "bank" ? "🏦 Bank" : "⚡ Stripe"}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <TouchableOpacity
              style={[styles.confirmBtn, { backgroundColor: CATEGORY_CONFIG[withdrawCategory].color }]}
              onPress={confirmWithdraw}
            >
              <Feather name="arrow-up-right" size={16} color="#000" />
              <Text style={styles.confirmText}>POTWIERDŹ WYPŁATĘ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  heroCard: { borderRadius: 16, borderWidth: 1.5, padding: 16, marginBottom: 16, gap: 14, overflow: "hidden" },
  heroTop: { flexDirection: "row", alignItems: "center", gap: 14 },
  heroIcon: { width: 56, height: 56, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  heroLabel: { fontSize: 10, fontWeight: "800", color: "#f59e0b99", letterSpacing: 2 },
  heroAmount: { fontSize: 30, fontWeight: "900", color: "#f59e0b", letterSpacing: -1 },
  heroSub: { fontSize: 10, color: "#ffffff55", marginTop: 2 },
  mainWithdrawBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 12, paddingVertical: 14 },
  mainWithdrawText: { fontSize: 14, fontWeight: "900", color: "#000", letterSpacing: 1 },
  pendingRow: { flexDirection: "row", alignItems: "center", gap: 8, borderTopWidth: 1, paddingTop: 10 },
  pendingDot: { width: 6, height: 6, borderRadius: 3 },
  pendingText: { fontSize: 11 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 2, marginBottom: 10 },
  catCard: { flexDirection: "row", alignItems: "center", gap: 12, borderRadius: 14, borderWidth: 1, padding: 14, marginBottom: 10, overflow: "hidden" },
  catIcon: { width: 44, height: 44, borderRadius: 12, alignItems: "center", justifyContent: "center" },
  catLabel: { fontSize: 14, fontWeight: "700", marginBottom: 6 },
  catBar: { height: 4, backgroundColor: "#ffffff11", borderRadius: 2, marginBottom: 4, overflow: "hidden" },
  catBarFill: { height: "100%", borderRadius: 2 },
  catPercent: { fontSize: 10 },
  catRight: { alignItems: "flex-end", gap: 8 },
  catAmount: { fontSize: 16, fontWeight: "900" },
  catWithdrawBtn: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 10, paddingVertical: 5, borderRadius: 8, borderWidth: 1 },
  catWithdrawText: { fontSize: 11, fontWeight: "700" },
  txCard: { flexDirection: "row", alignItems: "center", gap: 10, borderRadius: 12, borderWidth: 1, padding: 12, marginBottom: 8 },
  txIcon: { width: 34, height: 34, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  txDesc: { fontSize: 12, fontWeight: "600", marginBottom: 2 },
  txMeta: { fontSize: 10 },
  txRight: { alignItems: "flex-end", gap: 4 },
  txAmount: { fontSize: 13, fontWeight: "800" },
  txStatus: { width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  txStatusText: { fontSize: 10, fontWeight: "800" },
  modalOverlay: { flex: 1, backgroundColor: "#000000cc", justifyContent: "flex-end" },
  modalBox: { borderRadius: 20, borderWidth: 1.5, padding: 20, margin: 16, gap: 14 },
  modalHeader: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
  modalTitle: { fontSize: 16, fontWeight: "800", flex: 1 },
  modalAvail: { fontSize: 13 },
  modalInput: { borderWidth: 1.5, borderRadius: 12, padding: 14, fontSize: 20, fontWeight: "700" },
  modalLabel: { fontSize: 12, fontWeight: "600" },
  methodRow: { flexDirection: "row", gap: 8 },
  methodChip: { flex: 1, borderRadius: 10, borderWidth: 1.5, paddingVertical: 10, alignItems: "center" },
  methodText: { fontSize: 12, fontWeight: "700" },
  confirmBtn: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 8, borderRadius: 12, paddingVertical: 14 },
  confirmText: { fontSize: 14, fontWeight: "900", color: "#000", letterSpacing: 1 },
});
