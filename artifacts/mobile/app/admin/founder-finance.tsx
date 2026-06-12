import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import StarField from "@/components/StarField";
import { PAYOUT_REQUESTS, REVENUE, REVENUE_SOURCES } from "@/data/admin";
import { usePayout } from "@/context/PayoutContext";
import { useColors } from "@/hooks/useColors";
import type { PayoutRequest } from "@/data/admin";

type PayoutStatus = "Pending" | "Processing" | "Completed" | "Failed";

const STATUS_CONFIG: Record<PayoutStatus, { color: string; icon: string }> = {
  Pending: { color: "#f59e0b", icon: "clock" },
  Processing: { color: "#00d4ff", icon: "loader" },
  Completed: { color: "#10b981", icon: "check-circle" },
  Failed: { color: "#ef4444", icon: "x-circle" },
};

function buildCSV(rows: PayoutRequest[]): string {
  const header = "Creator,Amount (EUR),Method,Status,Requested At,Tier\n";
  const body = rows
    .map(
      (r) =>
        `"${r.creator}",${r.amount},"${r.method}","${r.status}","${r.requestedAt}","${r.tier}"`
    )
    .join("\n");
  return header + body;
}

function buildRevenueCSV(): string {
  const lines = [
    "Metric,Value",
    `Total Revenue (all-time),€${REVENUE.totalEver.toLocaleString()}`,
    `Monthly Revenue,€${REVENUE.monthly.toLocaleString()}`,
    `Yearly Revenue,€${REVENUE.yearly.toLocaleString()}`,
    `Daily Revenue,€${REVENUE.daily.toLocaleString()}`,
    `Active Subscriptions,${REVENUE.activeSubscriptions.toLocaleString()}`,
    `Marketplace Sales,€${REVENUE.marketplaceSales.toLocaleString()}`,
    `Subscription Revenue,€${REVENUE.platformCut.toLocaleString()}`,
    `Promotion Revenue,€${REVENUE.promotionRevenue.toLocaleString()}`,
  ];
  return lines.join("\n");
}

export default function FounderFinanceScreen() {
  const colors = useColors();
  const { payout } = usePayout();
  const [payouts, setPayouts] = useState(PAYOUT_REQUESTS);
  const [filter, setFilter] = useState<PayoutStatus | "All">("All");
  const [exporting, setExporting] = useState(false);

  const pendingTotal = payouts
    .filter((p) => p.status === "Pending" || p.status === "Processing")
    .reduce((s, p) => s + p.amount, 0);
  const completedTotal = payouts
    .filter((p) => p.status === "Completed")
    .reduce((s, p) => s + p.amount, 0);

  const filtered = filter === "All" ? payouts : payouts.filter((p) => p.status === filter);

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
  const handleProcess = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setPayouts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: "Processing" as const } : p))
    );
  };

  const exportPayoutsCSV = async () => {
    setExporting(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const csv = buildCSV(payouts);
    try {
      await Share.share({
        title: "Rakersonix — Payout Report",
        message: csv,
      });
    } catch {
      Alert.alert("Export", "Skopiowano CSV do schowka:\n\n" + csv.slice(0, 300) + "...");
    }
    setExporting(false);
  };

  const exportRevenueCSV = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const csv = buildRevenueCSV();
    try {
      await Share.share({
        title: "Rakersonix — Revenue Report",
        message: csv,
      });
    } catch {
      Alert.alert("Export", "Raport przychodów:\n\n" + csv);
    }
  };

  const exportPDFReport = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const report = `
RAKERSONIX UNIVERSE — FOUNDER FINANCE REPORT
============================================
Generated: ${new Date().toLocaleString("pl-PL")}

REVENUE OVERVIEW
----------------
Total (all-time):    €${REVENUE.totalEver.toLocaleString()}
Monthly Revenue:     €${REVENUE.monthly.toLocaleString()}
Yearly Revenue:      €${REVENUE.yearly.toLocaleString()}
Daily Revenue:       €${REVENUE.daily.toLocaleString()}
Active Subscriptions: ${REVENUE.activeSubscriptions.toLocaleString()}

MARKETPLACE
-----------
Marketplace Sales:   €${REVENUE.marketplaceSales.toLocaleString()}
Promotion Revenue:   €${REVENUE.promotionRevenue.toLocaleString()}

PAYOUTS
-------
Pending:   €${pendingTotal.toFixed(2)}
Completed: €${completedTotal.toFixed(2)}
Total Requests: ${payouts.length}

DEFAULT PAYOUT METHOD
---------------------
${payout.defaultMethod ? payout.defaultMethod.toUpperCase() : "Not configured"}
============================================
`;
    try {
      await Share.share({ title: "Finance Report — Rakersonix", message: report });
    } catch {
      Alert.alert("PDF Report", report.slice(0, 500));
    }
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
        {/* Revenue Dashboard */}
        <SectionHead title="REVENUE DASHBOARD" icon="trending-up" color={colors.primary} colors={colors} />

        <View style={styles.heroRow}>
          <View style={[styles.heroCard, { backgroundColor: colors.card, borderColor: "#10b98155" }]}>
            <Text style={[styles.heroLabel, { color: colors.mutedForeground }]}>ALL-TIME</Text>
            <Text style={[styles.heroValue, { color: "#10b981" }]}>
              €{(REVENUE.totalEver / 1000000).toFixed(2)}M
            </Text>
          </View>
          <View style={[styles.heroCard, { backgroundColor: colors.card, borderColor: "#00d4ff55" }]}>
            <Text style={[styles.heroLabel, { color: colors.mutedForeground }]}>TEN ROK</Text>
            <Text style={[styles.heroValue, { color: "#00d4ff" }]}>
              €{(REVENUE.yearly / 1000).toFixed(0)}K
            </Text>
          </View>
        </View>

        <View style={styles.statGrid}>
          <StatBox label="Ten miesiąc" value={`€${REVENUE.monthly.toLocaleString()}`} color="#9333ea" colors={colors} />
          <StatBox label="Dziś" value={`€${REVENUE.daily.toLocaleString()}`} color="#f59e0b" colors={colors} />
          <StatBox label="Subskrypcje" value={REVENUE.activeSubscriptions.toLocaleString()} color="#00d4ff" colors={colors} />
          <StatBox label="Marketplace" value={`€${(REVENUE.marketplaceSales / 1000).toFixed(0)}K`} color="#ff6b35" colors={colors} />
          <StatBox label="Subskrypcje €" value={`€${(REVENUE.platformCut / 1000).toFixed(0)}K`} color="#10b981" colors={colors} />
          <StatBox label="Promocje" value={`€${REVENUE.promotionRevenue.toLocaleString()}`} color="#e879f9" colors={colors} />
        </View>

        {/* Revenue Sources mini chart */}
        <View style={[styles.sourcesCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.sourcesTitle, { color: colors.foreground }]}>Źródła przychodów</Text>
          {REVENUE_SOURCES.map((s) => (
            <View key={s.name} style={styles.sourceRow}>
              <Text style={[styles.sourceName, { color: colors.mutedForeground }]}>{s.name}</Text>
              <View style={[styles.sourceBar, { backgroundColor: colors.muted }]}>
                <View style={[styles.sourceBarFill, { backgroundColor: s.color, width: `${s.percent}%` }]} />
              </View>
              <Text style={[styles.sourcePercent, { color: s.color }]}>{s.percent}%</Text>
            </View>
          ))}
        </View>

        {/* Payout Summary */}
        <SectionHead title="PAYOUT SUMMARY" icon="send" color="#f59e0b" colors={colors} />
        <View style={styles.payoutSummary}>
          <PayoutStat label="Oczekuje" value={`€${pendingTotal.toFixed(0)}`} color="#f59e0b" colors={colors} />
          <PayoutStat label="Ukończone" value={`€${completedTotal.toFixed(0)}`} color="#10b981" colors={colors} />
          <PayoutStat label="Łącznie" value={`${payouts.length} wypłat`} color={colors.primary} colors={colors} />
        </View>

        {/* Default method */}
        <View style={[styles.defaultMethodCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Feather name="credit-card" size={14} color={colors.primary} />
          <Text style={[styles.defaultMethodText, { color: colors.foreground }]}>
            Domyślna metoda wypłat:{" "}
            <Text style={{ color: colors.primary, fontWeight: "700" }}>
              {payout.defaultMethod
                ? payout.defaultMethod === "paypal"
                  ? "PayPal"
                  : payout.defaultMethod === "bank"
                    ? "Bank Transfer"
                    : "Stripe"
                : "Nie ustawiono"}
            </Text>
          </Text>
        </View>

        {/* Export Buttons */}
        <SectionHead title="EKSPORT RAPORTÓW" icon="download" color="#00d4ff" colors={colors} />
        <View style={styles.exportRow}>
          <ExportBtn
            icon="file-text"
            label="Wypłaty CSV"
            color="#10b981"
            colors={colors}
            onPress={exportPayoutsCSV}
            loading={exporting}
          />
          <ExportBtn
            icon="bar-chart-2"
            label="Przychody CSV"
            color="#9333ea"
            colors={colors}
            onPress={exportRevenueCSV}
          />
          <ExportBtn
            icon="file"
            label="PDF Report"
            color="#f59e0b"
            colors={colors}
            onPress={exportPDFReport}
          />
        </View>

        {/* Payout Request Management */}
        <SectionHead title="ZARZĄDZANIE WYPŁATAMI" icon="list" color="#9333ea" colors={colors} />

        {/* Filter */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow} style={{ flexGrow: 0 }}>
          {(["All", "Pending", "Processing", "Completed", "Failed"] as const).map((f) => {
            const active = filter === f;
            const col = f === "All" ? colors.primary : STATUS_CONFIG[f as PayoutStatus]?.color ?? colors.primary;
            return (
              <TouchableOpacity
                key={f}
                style={[styles.filterChip, { backgroundColor: active ? col + "22" : colors.card, borderColor: active ? col : colors.border }]}
                onPress={() => setFilter(f)}
              >
                <Text style={[styles.filterText, { color: active ? col : colors.mutedForeground }, active && { fontWeight: "700" }]}>
                  {f === "All" ? "Wszystkie" : f} ({f === "All" ? payouts.length : payouts.filter((p) => p.status === f).length})
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {filtered.map((p) => (
          <PayoutCard
            key={p.id}
            payout={p}
            colors={colors}
            onApprove={() => handleApprove(p.id)}
            onReject={() => handleReject(p.id)}
            onProcess={() => handleProcess(p.id)}
          />
        ))}
      </ScrollView>
    </View>
  );
}

function PayoutCard({
  payout,
  colors,
  onApprove,
  onReject,
  onProcess,
}: {
  payout: PayoutRequest;
  colors: ReturnType<typeof useColors>;
  onApprove: () => void;
  onReject: () => void;
  onProcess: () => void;
}) {
  const cfg = STATUS_CONFIG[payout.status as PayoutStatus];
  return (
    <View style={[styles.payoutCard, { backgroundColor: colors.card, borderColor: cfg.color + "44" }]}>
      <View style={styles.payoutTop}>
        <View style={[styles.payoutAvatar, { backgroundColor: payout.tierColor + "33", borderColor: payout.tierColor + "55" }]}>
          <Text style={styles.avatarLetter}>{payout.creator[0]}</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[styles.payoutName, { color: colors.foreground }]}>{payout.creator}</Text>
          <View style={styles.payoutMeta}>
            <View style={[styles.tierBadge, { backgroundColor: payout.tierColor + "22" }]}>
              <Text style={[styles.tierText, { color: payout.tierColor }]}>{payout.tier}</Text>
            </View>
            <Text style={[styles.payoutTime, { color: colors.mutedForeground }]}>{payout.requestedAt}</Text>
          </View>
        </View>
        <View style={styles.payoutRight}>
          <Text style={[styles.payoutAmount, { color: colors.foreground }]}>€{payout.amount.toLocaleString()}</Text>
          <View style={[styles.statusBadge, { backgroundColor: cfg.color + "22" }]}>
            <Feather name={cfg.icon as any} size={10} color={cfg.color} />
            <Text style={[styles.statusText, { color: cfg.color }]}>{payout.status}</Text>
          </View>
        </View>
      </View>

      <View style={[styles.methodPill, { backgroundColor: colors.muted }]}>
        <Feather name="credit-card" size={11} color={colors.mutedForeground} />
        <Text style={[styles.methodText, { color: colors.foreground }]}>{payout.method}</Text>
      </View>

      {payout.status === "Pending" && (
        <View style={styles.actionRow}>
          <ActionBtn icon="check" label="Zatwierdź" color="#10b981" colors={colors} onPress={onApprove} />
          <ActionBtn icon="loader" label="W toku" color="#00d4ff" colors={colors} onPress={onProcess} />
          <ActionBtn icon="x" label="Odrzuć" color="#ef4444" colors={colors} onPress={onReject} />
        </View>
      )}
      {payout.status === "Processing" && (
        <View style={styles.actionRow}>
          <ActionBtn icon="check-circle" label="Oznacz ukończona" color="#10b981" colors={colors} onPress={onApprove} />
          <ActionBtn icon="x" label="Odrzuć" color="#ef4444" colors={colors} onPress={onReject} />
        </View>
      )}
    </View>
  );
}

function ExportBtn({
  icon,
  label,
  color,
  colors,
  onPress,
  loading,
}: {
  icon: string;
  label: string;
  color: string;
  colors: ReturnType<typeof useColors>;
  onPress: () => void;
  loading?: boolean;
}) {
  return (
    <TouchableOpacity
      style={[styles.exportBtn, { backgroundColor: color + "18", borderColor: color + "55" }]}
      onPress={onPress}
      disabled={loading}
    >
      <Feather name={loading ? "loader" : (icon as any)} size={16} color={color} />
      <Text style={[styles.exportBtnText, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function ActionBtn({
  icon, label, color, colors, onPress,
}: {
  icon: string; label: string; color: string; colors: ReturnType<typeof useColors>; onPress: () => void;
}) {
  return (
    <TouchableOpacity style={[styles.actionBtn, { backgroundColor: color + "18", borderColor: color + "44" }]} onPress={onPress}>
      <Feather name={icon as any} size={11} color={color} />
      <Text style={[styles.actionBtnText, { color }]}>{label}</Text>
    </TouchableOpacity>
  );
}

function StatBox({ label, value, color, colors }: { label: string; value: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function PayoutStat({ label, value, color, colors }: { label: string; value: string; color: string; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[styles.payoutStatBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.payoutStatValue, { color }]}>{value}</Text>
      <Text style={[styles.payoutStatLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

function SectionHead({ title, icon, color, colors }: { title: string; icon: string; color: string; colors: ReturnType<typeof useColors> }) {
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
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12, marginTop: 4 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  heroRow: { flexDirection: "row", gap: 8, marginBottom: 10 },
  heroCard: { flex: 1, borderRadius: 12, borderWidth: 1.5, padding: 16, alignItems: "center", gap: 6 },
  heroLabel: { fontSize: 9, fontWeight: "700", letterSpacing: 1 },
  heroValue: { fontSize: 26, fontWeight: "900" },
  statGrid: { flexDirection: "row", flexWrap: "wrap", gap: 8, marginBottom: 14 },
  statBox: { width: "31%", borderRadius: 10, borderWidth: 1, padding: 10, gap: 4, alignItems: "center" },
  statValue: { fontSize: 13, fontWeight: "800" },
  statLabel: { fontSize: 9, fontWeight: "500", textAlign: "center" },
  sourcesCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 8, marginBottom: 20 },
  sourcesTitle: { fontSize: 12, fontWeight: "700", marginBottom: 4 },
  sourceRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  sourceName: { fontSize: 11, width: 90 },
  sourceBar: { flex: 1, height: 5, borderRadius: 3, overflow: "hidden" },
  sourceBarFill: { height: "100%", borderRadius: 3 },
  sourcePercent: { fontSize: 11, fontWeight: "700", width: 34, textAlign: "right" },
  payoutSummary: { flexDirection: "row", gap: 8, marginBottom: 10 },
  payoutStatBox: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 10, alignItems: "center", gap: 3 },
  payoutStatValue: { fontSize: 14, fontWeight: "800" },
  payoutStatLabel: { fontSize: 9, fontWeight: "500" },
  defaultMethodCard: { flexDirection: "row", alignItems: "center", gap: 8, borderRadius: 10, borderWidth: 1, padding: 12, marginBottom: 20 },
  defaultMethodText: { fontSize: 12 },
  exportRow: { flexDirection: "row", gap: 8, marginBottom: 18, flexWrap: "wrap" },
  exportBtn: { flex: 1, minWidth: 100, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 6, paddingVertical: 12, borderRadius: 10, borderWidth: 1 },
  exportBtnText: { fontSize: 12, fontWeight: "700" },
  filterRow: { paddingBottom: 12, gap: 7 },
  filterChip: { flexDirection: "row", alignItems: "center", paddingHorizontal: 10, paddingVertical: 6, borderRadius: 18, borderWidth: 1 },
  filterText: { fontSize: 11, fontWeight: "500" },
  payoutCard: { borderRadius: 12, borderWidth: 1, padding: 13, marginBottom: 8, gap: 10 },
  payoutTop: { flexDirection: "row", alignItems: "center", gap: 10 },
  payoutAvatar: { width: 40, height: 40, borderRadius: 20, borderWidth: 1.5, alignItems: "center", justifyContent: "center" },
  avatarLetter: { fontSize: 16, fontWeight: "800", color: "#fff" },
  payoutName: { fontSize: 13, fontWeight: "700", marginBottom: 3 },
  payoutMeta: { flexDirection: "row", alignItems: "center", gap: 7 },
  tierBadge: { paddingHorizontal: 5, paddingVertical: 2, borderRadius: 4 },
  tierText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.3 },
  payoutTime: { fontSize: 10 },
  payoutRight: { alignItems: "flex-end", gap: 5 },
  payoutAmount: { fontSize: 15, fontWeight: "800" },
  statusBadge: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  statusText: { fontSize: 9, fontWeight: "700" },
  methodPill: { flexDirection: "row", alignItems: "center", gap: 7, paddingHorizontal: 10, paddingVertical: 7, borderRadius: 8 },
  methodText: { fontSize: 11, fontWeight: "600" },
  actionRow: { flexDirection: "row", gap: 7 },
  actionBtn: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5, paddingVertical: 9, borderRadius: 8, borderWidth: 1 },
  actionBtnText: { fontSize: 11, fontWeight: "700" },
});
