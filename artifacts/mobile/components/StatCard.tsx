import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useColors } from "@/hooks/useColors";

type Props = {
  label: string;
  value: string;
  color?: string;
};

export default function StatCard({ label, value, color }: Props) {
  const colors = useColors();
  const accent = color ?? colors.primary;

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Text style={[styles.value, { color: accent }]}>{value}</Text>
      <Text style={[styles.label, { color: colors.mutedForeground }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    borderRadius: 10,
    borderWidth: 1,
    padding: 12,
    alignItems: "center",
    gap: 3,
  },
  value: {
    fontSize: 20,
    fontWeight: "800",
    letterSpacing: -0.5,
  },
  label: {
    fontSize: 10,
    fontWeight: "500",
    textAlign: "center",
    letterSpacing: 0.3,
  },
});
