import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StarField from "@/components/StarField";
import { PAYOUT_REQUESTS } from "@/data/admin";
import { useColors } from "@/hooks/useColors";
import type { PayoutRequest } from "@/data/admin";

const STATUS_CONFIG: Record<string, { color: string; icon: string }> = {
  Pending: { color: "#f59e0b", icon: "clock" },
  Processing: { color: "#00d4ff", icon: "loader" },
  Completed: { color: "#10b981", icon: "check-circle" },
  Failed: { color: "#ef4444", icon: "x-circle" },
};

const METHOD_CONFIG: Record<string, { color: string; icon: string }> = {
  PayPal: { color: "#003087", icon: "credit-card" },
  Stripe: { color: "#635bff", icon: "credit-card" },
  "Bank Transfer": { color: "#10b981", icon: "home" },
};

type FilterMode = "All" | "Pending" | "Processing" | "Completed" | "Failed";

export default function PayoutsScreen() {
  const colors = useColors();
  const [filter, setFilter] = useState<FilterMode>("All");
  const [payouts, setPayouts] = useState(PAYOUT_REQUESTS);

  const filtered =
    filter === "All" ? payouts : payouts.filter((p) => p.status === filter);

  const totalPending = payouts.filter((p) => p.status === "Pending" || p.status === "Processing")
    .reduce((s, p) => s + p.amount, 0);

  const handleApprove = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    setPayouts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Completed" as const } : p))
    );
  };

  const handleReject = (id: string) => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    setPayouts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Failed" as const } : p))
    );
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
        {/* Summary */}
        <View style={styles.summaryRow}>
          <SummaryBox label="Oczekuje wypłaty" value={`€${totalPending.toLocaleString()}`} color="#f59e0b" colors={colors} />
          <SummaryBox label="Łącznie wypłat" value={`${payouts.length}`} color="#00d4ff" colors={colors} />
          <SummaryBox
            label="Ukończone"
            value={`${payouts.filter((p) => p.status === "Completed").length}`}
            color="#10b981"
            colors={colors}
          />
        </View>

        {/* Payment Methods */}
        <View style={[styles.methodsCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.methodsTitle, { color: colors.foreground }]}>Obsługiwane metody płatności</Text>
          <View style={styles.methodsList}>
            {Object.entries(METHOD_CONFIG).map(([method, cfg]) => (
              <View key={method} style={[styles.methodBadge, { backgroundColor: cfg.color + "22", borderColor: cfg.color + "44" }]}>
                <Feather name={cfg.icon as any} size={13} color={cfg.color} />
                <Text style={[styles.methodText, { color: cfg.color }]}>{method}</Text>
                <Feather name="check" size={11} color={cfg.color} />
              </View>
            ))}
          </View>
        </View>

        {/* Filter */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filterRow}
          style={{ flexGrow: 0 }}
        >
          {(["All", "Pending", "Processing", "Completed", "Failed"] as FilterMode[]).map((f) => {
            const active = filter === f;
            const color =
              f === "All" ? colors.primary : STATUS_CONFIG[f]?.color ?? colors.primary;
            return (
              <TouchableOpacity
                key={f}
                style={[
                  styles.filterChip,
                  { backgroundColor: active ? color + "22" : colors.card, borderColor: active ? color : colors.border },
                ]}
                onPress={() => setFilter(f)}
              >
                {f !== "All" && (
                  <Feather name={STATUS_CONFIG[f].icon as any} size={11} color={active ? color : colors.mutedForeground} />
                )}
                <Text style={[styles.filterText, { color: active ? color : colors.mutedForeground }, active && { fontWeight: "700" }]}>
                  {f === "All" ? "Wszystkie" : f}
                </Text>
                <View style={[styles.filterCount, { backgroundColor: active ? color + "33" : colors.muted }]}>
                  <Text style={[styles.filterCountText, { color: active ? color : colors.mutedForeground }]}>
                    {f === "All" ? payouts.length : payouts.filter((p) => p.status === f).length}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Payout List */}
        {filtered.map((payout) => (
          <PayoutCard
            key={payout.id}
            payout={payout}
            colors={colors}
            onApprove={() => handleApprove(payout.id)}
            onReject={() => handleReject(payout.id)}
          />
        ))}

        {filtered.length === 0 && (
          <View style={styles.empty}>
            <Feather name="inbox" size={32} color={colors.mutedForeground} />
            <Text style={[styles.emptyText, { color: colors.mutedForeground }]}>
              Brak wypłat w tej kategorii
            </Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function PayoutCard({
  payout,
  colors,
  onApprove,
  onReject,
}: {
  payout: PayoutRequest;
  colors: ReturnType<typeof useColors>;
  onApprove: () => void;
  onReject: () => void;
}) {
  const statusCfg = STATUS_CONFIG[payout.status];
  const methodCfg = METHOD_CONFIG[payout.method];
  const canAction = payout.status === "Pending";

  return (
    <View style={[styles.payoutCard, { backgroundColor: colors.card, borderColor: statusCfg.color + "44" }]}>
      <View style={styles.payoutTop}>
        <View style={[styles.payoutAvatar, { backgroundColor: payout.tierColor + "33", borderColor: payout.tierColor + "55" }]}>
          <Text style={styles.payoutAvatarText}>{payout.creator[0]}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.payoutCreator, { color: colors.foreground }]}>{payout.creator}</Text>
          <View style={styles.payoutMeta}>
            <View style={[styles.tierBadge, { backgroundColor: payout.tierColor + "22" }]}>
              <Text style={[styles.tierText, { color: payout.tierColor }]}>{payout.tier}</Text>
            </View>
            <Text style={[styles.payoutTime, { color: colors.mutedForeground }]}>{payout.requestedAt}</Text>
          </View>
        </View>
        <View style={styles.payoutAmountCol}>
          <Text style={[styles.payoutAmount, { color: colors.foreground }]}>€{payout.amount.toLocaleString()}</Text>
          <View style={[styles.statusBadge, { backgroundColor: statusCfg.color + "22" }]}>
            <Feather name={statusCfg.icon as any} size={10} color={statusCfg.color} />
            <Text style={[styles.statusText, { color: statusCfg.color }]}>{payout.status}</Text>
          </View>
        </View>
      </View>

      <View style={[styles.payoutMethod, { backgroundColor: colors.muted }]}>
        <Feather name={methodCfg.icon as any} size={12} color={methodCfg.color} />
        <Text style={[styles.methodLabel, { color: colors.foreground }]}>{payout.method}</Text>
      </View>

      {canAction && (
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={[styles.approveBtn, { backgroundColor: "#10b981" + "22", borderColor: "#10b981" }]}
            onPress={onApprove}
          >
            <Feather name="check" size={13} color="#10b981" />
            <Text style={[styles.actionText, { color: "#10b981" }]}>Zatwierdź</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.rejectBtn, { backgroundColor: "#ef4444" + "22", borderColor: "#ef4444" }]}
            onPress={onReject}
          >
            <Feather name="x" size={13} color="#ef4444" />
            <Text style={[styles.actionText, { color: "#ef4444" }]}>Odrzuć</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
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

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  summaryRow: { flexDirection: "row", gap: 8, marginBottom: 14 },
  summaryBox: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    padding: 10,
    alignItems: "center",
    gap: 4,
  },
  sumValue: { fontSize: 15, fontWeight: "800" },
  sumLabel: { fontSize: 9, fontWeight: "500", textAlign: "center" },
  methodsCard: { borderRadius: 12, borderWidth: 1, padding: 14, marginBottom: 14, gap: 10 },
  methodsTitle: { fontSize: 12, fontWeight: "600" },
  methodsList: { flexDirection: "row", gap: 8, flexWrap: "wrap" },
  methodBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
  },
  methodText: { fontSize: 12, fontWeight: "600" },
  filterRow: { paddingBottom: 14, gap: 8 },
  filterChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    borderWidth: 1,
  },
  filterText: { fontSize: 11, fontWeight: "500" },
  filterCount: { paddingHorizontal: 5, paddingVertical: 1, borderRadius: 4 },
  filterCountText: { fontSize: 10, fontWeight: "700" },
  payoutCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 14,
    marginBottom: 10,
    gap: 10,
  },
  payoutTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  payoutAvatar: { width: 42, height: 42, borderRadius: 21, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  payoutAvatarText: { fontSize: 18, fontWeight: "800", color: "#fff" },
  payoutCreator: { fontSize: 14, fontWeight: "700", marginBottom: 4 },
  payoutMeta: { flexDirection: "row", alignItems: "center", gap: 8 },
  tierBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  tierText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.3 },
  payoutTime: { fontSize: 11 },
  payoutAmountCol: { alignItems: "flex-end", gap: 5 },
  payoutAmount: { fontSize: 16, fontWeight: "800" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 7, paddingVertical: 3, borderRadius: 5 },
  statusText: { fontSize: 10, fontWeight: "700" },
  payoutMethod: { flexDirection: "row", alignItems: "center", gap: 8, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 8 },
  methodLabel: { fontSize: 12, fontWeight: "600" },
  actionRow: { flexDirection: "row", gap: 8 },
  approveBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 8, borderWidth: 1 },
  rejectBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 10, borderRadius: 8, borderWidth: 1 },
  actionText: { fontSize: 13, fontWeight: "700" },
  empty: { alignItems: "center", paddingTop: 50, gap: 12 },
  emptyText: { fontSize: 14 },
});
