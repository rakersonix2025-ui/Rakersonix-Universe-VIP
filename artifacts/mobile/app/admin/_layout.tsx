import { Feather } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity } from "react-native";
import { useColors } from "@/hooks/useColors";

export default function AdminLayout() {
  const colors = useColors();
  const router = useRouter();

  const commonOptions = {
    headerStyle: { backgroundColor: colors.background },
    headerTintColor: colors.primary,
    headerTitleStyle: {
      color: colors.foreground,
      fontWeight: "700" as const,
      letterSpacing: 0.5,
    },
    headerShadowVisible: false,
    headerLeft: () => (
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginLeft: 4, padding: 4 }}
      >
        <Feather name="arrow-left" size={22} color={colors.primary} />
      </TouchableOpacity>
    ),
  };

  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{ ...commonOptions, title: "Admin Panel", headerLeft: undefined }}
      />
      <Stack.Screen
        name="creator-economy"
        options={{ ...commonOptions, title: "Creator Economy" }}
      />
      <Stack.Screen
        name="marketplace"
        options={{ ...commonOptions, title: "Marketplace" }}
      />
      <Stack.Screen
        name="earnings"
        options={{ ...commonOptions, title: "Przychody" }}
      />
      <Stack.Screen
        name="payouts"
        options={{ ...commonOptions, title: "Wypłaty" }}
      />
      <Stack.Screen
        name="subscriptions"
        options={{ ...commonOptions, title: "Subskrypcje" }}
      />
      <Stack.Screen
        name="monetization"
        options={{ ...commonOptions, title: "Monetyzacja" }}
      />
      <Stack.Screen
        name="payout-settings"
        options={{ ...commonOptions, title: "Ustawienia Wypłat" }}
      />
      <Stack.Screen
        name="payout-methods"
        options={{ ...commonOptions, title: "Metody Płatności" }}
      />
      <Stack.Screen
        name="founder-finance"
        options={{ ...commonOptions, title: "Founder Finance" }}
      />
      <Stack.Screen
        name="owner-panel"
        options={{ ...commonOptions, title: "Panel Właściciela", headerLeft: undefined }}
      />
      <Stack.Screen
        name="balance"
        options={{ ...commonOptions, title: "💰 Saldo i Wypłaty" }}
      />
    </Stack>
  );
}
