import { Feather } from "@expo/vector-icons";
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
import { SUBSCRIPTION_TIERS } from "@/data/admin";
import { useColors } from "@/hooks/useColors";

export default function SubscriptionsScreen() {
  const colors = useColors();
  const [expanded, setExpanded] = useState<string | null>(null);

  const paidTiers = SUBSCRIPTION_TIERS.filter((t) => !t.founderOnly && t.price > 0);
  const monthlyRevenuePotential = paidTiers.reduce((s, t) => s + t.price, 0);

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
        <View style={styles.statsRow}>
          <StatBox label="Pakietów" value={`${SUBSCRIPTION_TIERS.length}`} color={colors.primary} colors={colors} />
          <StatBox label="Maks. prowizja" value="10%" color="#ef4444" colors={colors} />
          <StatBox label="Min. prowizja" value="0%" color="#10b981" colors={colors} />
        </View>

        {/* Commission Table */}
        <View style={[styles.commissionCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
          <Text style={[styles.commissionTitle, { color: colors.foreground }]}>
            Konfiguracja Prowizji Marketplace
          </Text>
          <View style={styles.commissionList}>
            {SUBSCRIPTION_TIERS.map((tier) => (
              <View key={tier.id} style={styles.commRow}>
                <Text style={styles.commEmoji}>{tier.emoji}</Text>
                <Text style={[styles.commName, { color: colors.foreground }]}>{tier.name}</Text>
                <View style={[styles.commBar, { backgroundColor: colors.muted }]}>
                  <View
                    style={[
                      styles.commBarFill,
                      {
                        backgroundColor: tier.commission === 0 ? "#10b981" : tier.color,
                        width: `${(tier.commission / 10) * 100}%`,
                      },
                    ]}
                  />
                </View>
                <Text style={[styles.commPercent, { color: tier.commission === 0 ? "#10b981" : tier.color }]}>
                  {tier.commission}%
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Tier Cards */}
        <View style={styles.sectionHead}>
          <Feather name="layers" size={12} color={colors.primary} />
          <Text style={[styles.sectionTitle, { color: colors.primary }]}>PAKIETY PREMIUM</Text>
          <View style={[styles.line, { backgroundColor: colors.border }]} />
        </View>

        {SUBSCRIPTION_TIERS.map((tier) => {
          const isExpanded = expanded === tier.id;
          return (
            <TouchableOpacity
              key={tier.id}
              style={[
                styles.tierCard,
                {
                  backgroundColor: colors.card,
                  borderColor: tier.founderOnly ? "#f59e0b" : tier.color + "55",
                  borderWidth: tier.founderOnly ? 2 : 1,
                },
              ]}
              onPress={() => setExpanded(isExpanded ? null : tier.id)}
              activeOpacity={0.85}
            >
              {/* Header */}
              <View style={styles.tierHeader}>
                <Text style={styles.tierEmoji}>{tier.emoji}</Text>
                <View style={{ flex: 1 }}>
                  <View style={styles.tierNameRow}>
                    <Text style={[styles.tierName, { color: tier.color }]}>{tier.name}</Text>
                    {tier.popular && (
                      <View style={[styles.popularBadge, { backgroundColor: tier.color + "22" }]}>
                        <Text style={[styles.popularText, { color: tier.color }]}>⭐ POPULAR</Text>
                      </View>
                    )}
                    {tier.founderOnly && (
                      <View style={[styles.popularBadge, { backgroundColor: "#f59e0b22" }]}>
                        <Text style={[styles.popularText, { color: "#f59e0b" }]}>👑 OWNER ONLY</Text>
                      </View>
                    )}
                  </View>
                  <Text style={[styles.tierDesc, { color: colors.mutedForeground }]}>{tier.description}</Text>
                </View>
                <View style={styles.tierPriceCol}>
                  {tier.price > 0 ? (
                    <>
                      <Text style={[styles.tierPrice, { color: colors.foreground }]}>€{tier.price}</Text>
                      <Text style={[styles.tierPeriod, { color: colors.mutedForeground }]}>/{tier.period}</Text>
                    </>
                  ) : (
                    <Text style={[styles.tierFree, { color: tier.founderOnly ? "#f59e0b" : "#10b981" }]}>
                      {tier.founderOnly ? "OWNER" : "GRATIS"}
                    </Text>
                  )}
                </View>
              </View>

              {/* Commission chip */}
              <View style={styles.tierChips}>
                <View style={[styles.chip, { backgroundColor: (tier.commission === 0 ? "#10b981" : tier.color) + "22" }]}>
                  <Feather name="percent" size={10} color={tier.commission === 0 ? "#10b981" : tier.color} />
                  <Text style={[styles.chipText, { color: tier.commission === 0 ? "#10b981" : tier.color }]}>
                    {tier.commission}% prowizji
                  </Text>
                </View>
                <View style={[styles.chip, { backgroundColor: colors.muted }]}>
                  <Text style={[styles.chipText, { color: colors.mutedForeground }]}>
                    {tier.badge}
                  </Text>
                </View>
              </View>

              {/* Expanded Features */}
              {isExpanded && (
                <View style={[styles.features, { borderTopColor: colors.border }]}>
                  {tier.features.map((f) => (
                    <View key={f} style={styles.featureRow}>
                      <Feather name="check" size={12} color={tier.color} />
                      <Text style={[styles.featureText, { color: colors.foreground }]}>{f}</Text>
                    </View>
                  ))}
                </View>
              )}

              {/* Expand toggle */}
              <View style={styles.expandRow}>
                <Feather
                  name={isExpanded ? "chevron-up" : "chevron-down"}
                  size={14}
                  color={colors.mutedForeground}
                />
                <Text style={[styles.expandText, { color: colors.mutedForeground }]}>
                  {isExpanded ? "Zwiń" : `${tier.features.length} funkcji`}
                </Text>
              </View>
            </TouchableOpacity>
          );
        })}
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
  value: string;
  color: string;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <View style={[styles.statBox, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.statValue, { color }]}>{value}</Text>
      <Text style={[styles.statLabel, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16, paddingTop: 16 },
  statsRow: { flexDirection: "row", gap: 8, marginBottom: 16 },
  statBox: { flex: 1, borderRadius: 10, borderWidth: 1, padding: 12, alignItems: "center", gap: 4 },
  statValue: { fontSize: 20, fontWeight: "800" },
  statLabel: { fontSize: 9, fontWeight: "600", letterSpacing: 0.3 },
  commissionCard: { borderRadius: 12, borderWidth: 1, padding: 14, gap: 12, marginBottom: 20 },
  commissionTitle: { fontSize: 12, fontWeight: "700" },
  commissionList: { gap: 8 },
  commRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  commEmoji: { fontSize: 14, width: 20 },
  commName: { fontSize: 11, fontWeight: "600", width: 70 },
  commBar: { flex: 1, height: 6, borderRadius: 3, overflow: "hidden" },
  commBarFill: { height: "100%", borderRadius: 3 },
  commPercent: { fontSize: 11, fontWeight: "800", width: 30, textAlign: "right" },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 12 },
  sectionTitle: { fontSize: 10, fontWeight: "800", letterSpacing: 1.5 },
  line: { flex: 1, height: 1 },
  tierCard: { borderRadius: 14, padding: 14, marginBottom: 10, gap: 10 },
  tierHeader: { flexDirection: "row", alignItems: "flex-start", gap: 10 },
  tierEmoji: { fontSize: 26 },
  tierNameRow: { flexDirection: "row", alignItems: "center", gap: 7, flexWrap: "wrap" },
  tierName: { fontSize: 15, fontWeight: "800" },
  popularBadge: { paddingHorizontal: 7, paddingVertical: 2, borderRadius: 5 },
  popularText: { fontSize: 9, fontWeight: "800", letterSpacing: 0.5 },
  tierDesc: { fontSize: 11, marginTop: 3 },
  tierPriceCol: { alignItems: "flex-end" },
  tierPrice: { fontSize: 18, fontWeight: "800" },
  tierPeriod: { fontSize: 10 },
  tierFree: { fontSize: 14, fontWeight: "800" },
  tierChips: { flexDirection: "row", gap: 7 },
  chip: { flexDirection: "row", alignItems: "center", gap: 4, paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  chipText: { fontSize: 10, fontWeight: "600" },
  features: { borderTopWidth: 1, paddingTop: 10, gap: 7 },
  featureRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  featureText: { fontSize: 12, flex: 1 },
  expandRow: { flexDirection: "row", alignItems: "center", justifyContent: "center", gap: 5 },
  expandText: { fontSize: 11 },
});
