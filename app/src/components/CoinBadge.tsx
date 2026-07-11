import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, radius, spacing } from "../theme";

export function CoinBadge({ coins }: { coins: number }) {
  return (
    <View style={styles.badge}>
      <View style={styles.dot} />
      <Text style={styles.text}>{coins}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    paddingVertical: spacing(0.75),
    paddingHorizontal: spacing(1.5),
    gap: spacing(0.75),
    borderWidth: 1,
    borderColor: colors.border,
  },
  dot: {
    width: 16,
    height: 16,
    borderRadius: 8,
    backgroundColor: colors.coin,
  },
  text: {
    color: colors.text,
    fontWeight: "700",
    fontSize: 15,
  },
});
