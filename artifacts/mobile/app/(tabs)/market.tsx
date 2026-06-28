import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { LinearGradient } from "expo-linear-gradient";
import React, { useState } from "react";
import {
  Alert,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import StarField from "@/components/StarField";
import {
  FORGE_CATEGORIES,
  MARKET_ITEMS,
  PREMIUM_PLANS,
  type MarketItem,
  type PremiumPlan,
} from "@/data/market";
import { useColors } from "@/hooks/useColors";

type MarketTab = "market" | "forge" | "premium";

export default function MarketScreen() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<MarketTab>("market");
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const filtered =
    activeCategory === "all"
      ? MARKET_ITEMS
      : MARKET_ITEMS.filter((i) => i.category === activeCategory);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StarField />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[
          styles.scroll,
          { paddingTop: insets.top + 16, paddingBottom: Platform.OS === "web" ? 60 : 100 },
        ]}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={[styles.headerTitle, { color: colors.foreground }]}>⚡ Galaktyczny</Text>
            <Text style={[styles.headerSub, { color: colors.primary }]}>Rynek & Kuźnia Talentów</Text>
          </View>
          <TouchableOpacity
            style={[styles.uploadBtn, { backgroundColor: colors.primary, borderRadius: 10 }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              Alert.alert("Dodaj dzieło", "Wybierz typ swojego dzieła:\n\n🎨 Sztuka cyfrowa\n🎵 Muzyka\n📐 Grafika\n🧊 Model 3D", [
                { text: "Anuluj", style: "cancel" },
                { text: "Prześlij", onPress: () => {} },
              ]);
            }}
          >
            <Feather name="upload" size={16} color="#000" />
            <Text style={styles.uploadBtnText}>Dodaj</Text>
          </TouchableOpacity>
        </View>

        {/* Main Tabs */}
        <View style={[styles.tabBar, { backgroundColor: colors.muted, borderColor: colors.border }]}>
          {(["market", "forge", "premium"] as const).map((t) => {
            const labels = { market: "Rynek", forge: "Kuźnia", premium: "Premium" };
            const icons = { market: "shopping-bag", forge: "zap", premium: "star" };
            const active = activeTab === t;
            return (
              <TouchableOpacity
                key={t}
                style={[styles.tab, active && { backgroundColor: colors.card }]}
                onPress={() => { Haptics.selectionAsync(); setActiveTab(t); }}
              >
                <Feather name={icons[t] as any} size={14} color={active ? colors.primary : colors.mutedForeground} />
                <Text style={[styles.tabText, { color: active ? colors.primary : colors.mutedForeground }, active && { fontWeight: "700" }]}>
                  {labels[t]}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {activeTab === "market" && (
          <MarketSection filtered={filtered} activeCategory={activeCategory} setActiveCategory={setActiveCategory} colors={colors} />
        )}
        {activeTab === "forge" && <ForgeSection colors={colors} />}
        {activeTab === "premium" && <PremiumSection colors={colors} />}
      </ScrollView>
    </View>
  );
}

function MarketSection({
  filtered,
  activeCategory,
  setActiveCategory,
  colors,
}: {
  filtered: MarketItem[];
  activeCategory: string;
  setActiveCategory: (c: string) => void;
  colors: ReturnType<typeof useColors>;
}) {
  return (
    <>
      {/* Featured banner */}
      <LinearGradient
        colors={["#451a03", "#3b0764"]}
        style={[styles.featuredBanner, { borderColor: "#f59e0b44" }]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <View>
          <Text style={styles.featuredLabel}>🔥 TRENDING DZIŚ</Text>
          <Text style={styles.featuredTitle}>Galactic UI Kit 2025</Text>
          <Text style={styles.featuredSub}>200+ komponentów · StarForge · €49.99</Text>
        </View>
        <TouchableOpacity style={styles.featuredBtn} onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}>
          <Text style={styles.featuredBtnText}>Kup</Text>
        </TouchableOpacity>
      </LinearGradient>

      {/* Categories */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.catRow} style={{ flexGrow: 0, marginBottom: 14 }}>
        <TouchableOpacity
          style={[styles.catChip, { backgroundColor: activeCategory === "all" ? colors.primary + "22" : colors.card, borderColor: activeCategory === "all" ? colors.primary : colors.border }]}
          onPress={() => setActiveCategory("all")}
        >
          <Text style={[styles.catText, { color: activeCategory === "all" ? colors.primary : colors.mutedForeground }]}>Wszystkie</Text>
        </TouchableOpacity>
        {FORGE_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catChip, { backgroundColor: activeCategory === cat.id ? cat.color + "22" : colors.card, borderColor: activeCategory === cat.id ? cat.color : colors.border }]}
            onPress={() => setActiveCategory(cat.id)}
          >
            <Feather name={cat.icon as any} size={11} color={activeCategory === cat.id ? cat.color : colors.mutedForeground} />
            <Text style={[styles.catText, { color: activeCategory === cat.id ? cat.color : colors.mutedForeground }]}>{cat.label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Items grid */}
      <View style={styles.itemsGrid}>
        {filtered.map((item) => (
          <MarketItemCard key={item.id} item={item} colors={colors} />
        ))}
      </View>
    </>
  );
}

function MarketItemCard({ item, colors }: { item: MarketItem; colors: ReturnType<typeof useColors> }) {
  return (
    <TouchableOpacity
      style={[styles.itemCard, { backgroundColor: colors.card, borderColor: item.color + "44" }]}
      onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}
      activeOpacity={0.85}
    >
      {/* Visual */}
      <View style={[styles.itemVisual, { backgroundColor: item.color + "18" }]}>
        <Feather name={
          item.category === "music" ? "music" :
          item.category === "art" ? "image" :
          item.category === "3d" ? "box" :
          item.category === "template" ? "grid" : "layout"
        } size={26} color={item.color} />
        {item.isFeatured && (
          <View style={[styles.featuredDot, { backgroundColor: "#f59e0b" }]}>
            <Feather name="star" size={8} color="#000" />
          </View>
        )}
        {item.isNew && (
          <View style={[styles.newBadge, { backgroundColor: "#10b981" }]}>
            <Text style={styles.newBadgeText}>NOWE</Text>
          </View>
        )}
      </View>
      {/* Info */}
      <Text style={[styles.itemTitle, { color: colors.foreground }]} numberOfLines={2}>{item.title}</Text>
      <Text style={[styles.itemCreator, { color: colors.mutedForeground }]}>@{item.creator}</Text>
      <View style={styles.itemMeta}>
        <View style={[styles.licenseBadge, { backgroundColor: colors.muted }]}>
          <Text style={[styles.licenseText, { color: colors.mutedForeground }]}>{item.license}</Text>
        </View>
        <View style={styles.itemStats}>
          <Feather name="heart" size={10} color={colors.mutedForeground} />
          <Text style={[styles.itemStatVal, { color: colors.mutedForeground }]}>{(item.likes / 1000).toFixed(1)}K</Text>
        </View>
      </View>
      <View style={styles.itemBottom}>
        <Text style={[styles.itemPrice, { color: item.color }]}>
          €{item.price.toFixed(2)}
        </Text>
        <TouchableOpacity
          style={[styles.buyBtn, { backgroundColor: item.color }]}
          onPress={() => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            Alert.alert("Zakup", `Kupujesz: ${item.title}\nCena: €${item.price}`);
          }}
        >
          <Text style={styles.buyBtnText}>Kup</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

function ForgeSection({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <LinearGradient
        colors={["#1e1b4b", "#0f172a"]}
        style={[styles.forgeBanner, { borderColor: "#635bff55" }]}
      >
        <Text style={styles.forgeEmoji}>⚡</Text>
        <View>
          <Text style={styles.forgeTitle}>Kuźnia Galaktycznych Talentów</Text>
          <Text style={styles.forgeSub}>Twórz, dziel się i sprzedawaj swoje dzieła społeczności</Text>
        </View>
      </LinearGradient>

      <View style={styles.forgeGrid}>
        {FORGE_CATEGORIES.map((cat) => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.forgeCatCard, { backgroundColor: colors.card, borderColor: cat.color + "44" }]}
            onPress={() => {
              Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
              Alert.alert("Kuźnia — " + cat.label, cat.description + `\n\n${cat.count.toLocaleString()} dzieł dostępnych`);
            }}
          >
            <View style={[styles.forgeCatIcon, { backgroundColor: cat.color + "22" }]}>
              <Feather name={cat.icon as any} size={24} color={cat.color} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={[styles.forgeCatLabel, { color: colors.foreground }]}>{cat.label}</Text>
              <Text style={[styles.forgeCatDesc, { color: colors.mutedForeground }]}>{cat.description}</Text>
              <Text style={[styles.forgeCatCount, { color: cat.color }]}>{cat.count.toLocaleString()} dzieł</Text>
            </View>
            <Feather name="chevron-right" size={16} color={cat.color} />
          </TouchableOpacity>
        ))}
      </View>

      {/* Upload CTA */}
      <TouchableOpacity
        style={[styles.uploadCta, { backgroundColor: "#635bff22", borderColor: "#635bff55" }]}
        onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium)}
      >
        <Feather name="upload-cloud" size={24} color="#635bff" />
        <View>
          <Text style={[styles.uploadCtaTitle, { color: colors.foreground }]}>Dodaj swoje dzieło</Text>
          <Text style={[styles.uploadCtaSub, { color: colors.mutedForeground }]}>Sztuka, muzyka, grafika, modele 3D — zacznij sprzedawać!</Text>
        </View>
      </TouchableOpacity>
    </>
  );
}

function PremiumSection({ colors }: { colors: ReturnType<typeof useColors> }) {
  return (
    <>
      <View style={styles.premiumHeader}>
        <Text style={[styles.premiumTitle, { color: colors.foreground }]}>Plany Premium</Text>
        <Text style={[styles.premiumSub, { color: colors.mutedForeground }]}>
          Wybierz plan dopasowany do Twoich potrzeb i odblokuj pełen potencjał platformy
        </Text>
      </View>
      {PREMIUM_PLANS.map((plan) => (
        <PremiumPlanCard key={plan.id} plan={plan} colors={colors} />
      ))}
    </>
  );
}

function PremiumPlanCard({ plan, colors }: { plan: PremiumPlan; colors: ReturnType<typeof useColors> }) {
  return (
    <View style={[
      styles.planCard,
      {
        borderColor: plan.isOwner ? "#f59e0b" : plan.isPopular ? plan.color : plan.color + "44",
        borderWidth: plan.isOwner || plan.isPopular ? 2 : 1,
      },
    ]}>
      <LinearGradient
        colors={plan.gradient}
        style={styles.planGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        {/* Plan badges */}
        {plan.isPopular && (
          <View style={[styles.planPopular, { backgroundColor: plan.color }]}>
            <Text style={styles.planPopularText}>🔥 NAJPOPULARNIEJSZY</Text>
          </View>
        )}
        {plan.isOwner && (
          <View style={[styles.planOwner, { backgroundColor: "#f59e0b" }]}>
            <Text style={styles.planOwnerText}>👑 WŁAŚCICIEL — DOŻYWOTNI</Text>
          </View>
        )}

        <View style={styles.planTop}>
          <Text style={styles.planEmoji}>{plan.emoji}</Text>
          <View style={{ flex: 1 }}>
            <Text style={[styles.planName, { color: plan.color }]}>{plan.name}</Text>
            <View style={styles.planPriceRow}>
              {plan.price === "FREE" ? (
                <Text style={styles.planPriceFree}>DARMOWY</Text>
              ) : plan.price === "LIFETIME" ? (
                <Text style={[styles.planPriceLifetime, { color: "#f59e0b" }]}>DOŻYWOTNI ∞</Text>
              ) : (
                <>
                  <Text style={styles.planPrice}>€{plan.price}</Text>
                  <Text style={[styles.planPeriod, { color: "#ffffff66" }]}>/{plan.period === "month" ? "mies." : "rok"}</Text>
                </>
              )}
            </View>
          </View>
          <View style={[styles.planCommission, { backgroundColor: plan.color + "22" }]}>
            <Text style={[styles.planCommissionVal, { color: plan.color }]}>{plan.commission}%</Text>
            <Text style={[styles.planCommissionLbl, { color: "#ffffff66" }]}>prowizja</Text>
          </View>
        </View>

        <View style={[styles.planDivider, { backgroundColor: plan.color + "33" }]} />

        {plan.features.map((feat) => (
          <View key={feat} style={styles.planFeat}>
            <Feather name="check" size={12} color={plan.color} />
            <Text style={styles.planFeatText}>{feat}</Text>
          </View>
        ))}

        <View style={styles.planMeta}>
          <View style={[styles.planMetaBox, { backgroundColor: "#ffffff11" }]}>
            <Text style={[styles.planMetaLabel, { color: "#ffffff88" }]}>Upload</Text>
            <Text style={[styles.planMetaVal, { color: plan.color }]}>{plan.maxUpload}</Text>
          </View>
          <View style={[styles.planMetaBox, { backgroundColor: "#ffffff11" }]}>
            <Text style={[styles.planMetaLabel, { color: "#ffffff88" }]}>Storage</Text>
            <Text style={[styles.planMetaVal, { color: plan.color }]}>{plan.maxStorage}</Text>
          </View>
        </View>

        {!plan.isOwner && (
          <TouchableOpacity
            style={[styles.planBtn, { backgroundColor: plan.color }]}
            onPress={() => {
              Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
              Alert.alert("Plan " + plan.name, plan.price === "FREE" ? "Plan darmowy — już aktywny!" : `Aktywacja planu ${plan.name}\nCena: €${plan.price}/${plan.period === "month" ? "mies." : "rok"}`);
            }}
          >
            <Text style={[styles.planBtnText, { color: plan.color === "#f59e0b" ? "#000" : "#fff" }]}>
              {plan.price === "FREE" ? "Obecny plan" : `Wybierz ${plan.name}`}
            </Text>
          </TouchableOpacity>
        )}
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  scroll: { paddingHorizontal: 16 },
  header: { flexDirection: "row", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 14 },
  headerTitle: { fontSize: 22, fontWeight: "900" },
  headerSub: { fontSize: 13, fontWeight: "700" },
  uploadBtn: { flexDirection: "row", alignItems: "center", gap: 6, paddingHorizontal: 14, paddingVertical: 9 },
  uploadBtnText: { color: "#000", fontSize: 13, fontWeight: "700" },
  tabBar: { flexDirection: "row", borderRadius: 12, borderWidth: 1, padding: 4, marginBottom: 16, gap: 2 },
  tab: { flex: 1, flexDirection: "row", alignItems: "center", justifyContent: "center", paddingVertical: 9, borderRadius: 9, gap: 6 },
  tabText: { fontSize: 12, fontWeight: "600" },
  featuredBanner: { borderRadius: 14, borderWidth: 1, padding: 18, flexDirection: "row", alignItems: "center", marginBottom: 14, gap: 12 },
  featuredLabel: { color: "#f59e0b", fontSize: 9, fontWeight: "800", letterSpacing: 1, marginBottom: 4 },
  featuredTitle: { color: "#fff", fontSize: 18, fontWeight: "900", marginBottom: 3 },
  featuredSub: { color: "#ffffff88", fontSize: 11 },
  featuredBtn: { backgroundColor: "#f59e0b", paddingHorizontal: 16, paddingVertical: 9, borderRadius: 9 },
  featuredBtnText: { color: "#000", fontWeight: "800", fontSize: 13 },
  catRow: { gap: 7, paddingRight: 8 },
  catChip: { flexDirection: "row", alignItems: "center", gap: 5, paddingHorizontal: 11, paddingVertical: 7, borderRadius: 18, borderWidth: 1 },
  catText: { fontSize: 11, fontWeight: "500" },
  itemsGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  itemCard: { width: "47%", borderRadius: 12, borderWidth: 1, overflow: "hidden" },
  itemVisual: { height: 90, alignItems: "center", justifyContent: "center" },
  featuredDot: { position: "absolute", top: 8, right: 8, width: 20, height: 20, borderRadius: 10, alignItems: "center", justifyContent: "center" },
  newBadge: { position: "absolute", top: 8, left: 8, paddingHorizontal: 6, paddingVertical: 2, borderRadius: 5 },
  newBadgeText: { color: "#fff", fontSize: 8, fontWeight: "900" },
  itemTitle: { fontSize: 12, fontWeight: "700", padding: 8, paddingBottom: 2, lineHeight: 16 },
  itemCreator: { fontSize: 10, paddingHorizontal: 8, marginBottom: 4 },
  itemMeta: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", paddingHorizontal: 8, marginBottom: 6 },
  licenseBadge: { paddingHorizontal: 6, paddingVertical: 2, borderRadius: 4 },
  licenseText: { fontSize: 9, fontWeight: "500" },
  itemStats: { flexDirection: "row", alignItems: "center", gap: 3 },
  itemStatVal: { fontSize: 10 },
  itemBottom: { flexDirection: "row", alignItems: "center", justifyContent: "space-between", padding: 8, paddingTop: 4 },
  itemPrice: { fontSize: 14, fontWeight: "800" },
  buyBtn: { paddingHorizontal: 10, paddingVertical: 5, borderRadius: 7 },
  buyBtnText: { color: "#fff", fontSize: 11, fontWeight: "700" },
  forgeBanner: { borderRadius: 14, borderWidth: 1, padding: 18, flexDirection: "row", alignItems: "center", gap: 14, marginBottom: 14 },
  forgeEmoji: { fontSize: 36 },
  forgeTitle: { color: "#fff", fontSize: 16, fontWeight: "800", marginBottom: 4 },
  forgeSub: { color: "#ffffff88", fontSize: 11, lineHeight: 16 },
  forgeGrid: { gap: 10, marginBottom: 14 },
  forgeCatCard: { flexDirection: "row", alignItems: "center", gap: 14, borderRadius: 12, borderWidth: 1, padding: 14 },
  forgeCatIcon: { width: 50, height: 50, borderRadius: 13, alignItems: "center", justifyContent: "center" },
  forgeCatLabel: { fontSize: 15, fontWeight: "700", marginBottom: 2 },
  forgeCatDesc: { fontSize: 11, marginBottom: 3 },
  forgeCatCount: { fontSize: 12, fontWeight: "700" },
  uploadCta: { borderRadius: 14, borderWidth: 1, padding: 18, flexDirection: "row", alignItems: "center", gap: 14 },
  uploadCtaTitle: { fontSize: 15, fontWeight: "700", marginBottom: 3 },
  uploadCtaSub: { fontSize: 11, lineHeight: 16 },
  premiumHeader: { marginBottom: 16, gap: 6 },
  premiumTitle: { fontSize: 22, fontWeight: "900" },
  premiumSub: { fontSize: 13, lineHeight: 18 },
  planCard: { borderRadius: 16, marginBottom: 12, overflow: "hidden" },
  planGradient: { padding: 18, gap: 12 },
  planPopular: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 4 },
  planPopularText: { color: "#fff", fontSize: 10, fontWeight: "900" },
  planOwner: { alignSelf: "flex-start", paddingHorizontal: 10, paddingVertical: 4, borderRadius: 6, marginBottom: 4 },
  planOwnerText: { color: "#000", fontSize: 10, fontWeight: "900" },
  planTop: { flexDirection: "row", alignItems: "center", gap: 12 },
  planEmoji: { fontSize: 36 },
  planName: { fontSize: 18, fontWeight: "900", marginBottom: 3 },
  planPriceRow: { flexDirection: "row", alignItems: "baseline", gap: 3 },
  planPriceFree: { color: "#10b981", fontSize: 15, fontWeight: "800" },
  planPriceLifetime: { fontSize: 16, fontWeight: "900" },
  planPrice: { color: "#fff", fontSize: 22, fontWeight: "900" },
  planPeriod: { fontSize: 12 },
  planCommission: { alignItems: "center", padding: 10, borderRadius: 10, gap: 2 },
  planCommissionVal: { fontSize: 16, fontWeight: "900" },
  planCommissionLbl: { fontSize: 8, fontWeight: "600" },
  planDivider: { height: 1, marginVertical: 4 },
  planFeat: { flexDirection: "row", alignItems: "flex-start", gap: 9 },
  planFeatText: { color: "#ffffffcc", fontSize: 13, flex: 1, lineHeight: 19 },
  planMeta: { flexDirection: "row", gap: 10 },
  planMetaBox: { flex: 1, borderRadius: 8, padding: 8, gap: 3, alignItems: "center" },
  planMetaLabel: { fontSize: 9, fontWeight: "600" },
  planMetaVal: { fontSize: 13, fontWeight: "800" },
  planBtn: { borderRadius: 12, paddingVertical: 13, alignItems: "center" },
  planBtnText: { fontSize: 15, fontWeight: "800" },
});
