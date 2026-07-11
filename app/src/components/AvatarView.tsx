import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { AvatarEquip } from "../api/types";
import { AVATAR_ASSETS } from "./avatarAssets";
import { colors } from "../theme";

interface Props {
  equip: AvatarEquip | null;
  size?: number;
  circleColor?: string;
}

const SPRITE_ASPECT = 320 / 160; // grid is 16 wide x 32 tall

export function AvatarView({ equip, size = 160, circleColor = colors.primary }: Props) {
  const height = size * SPRITE_ASPECT;
  const layers = [
    "base_body",
    equip?.shortsSlug,
    equip?.shoesSlug,
    equip?.shirtSlug,
    equip?.hatSlug,
  ].filter((key): key is string => !!key && !!AVATAR_ASSETS[key]);

  return (
    <View style={[styles.circle, { width: size * 1.5, height: size * 1.5, borderRadius: (size * 1.5) / 2, backgroundColor: circleColor }]}>
      <View style={{ width: size, height, marginTop: size * 0.15 }}>
        {layers.map((key) => (
          <Image key={key} source={AVATAR_ASSETS[key]} style={StyleSheet.absoluteFill} resizeMode="contain" />
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  circle: {
    alignItems: "center",
    justifyContent: "flex-end",
    overflow: "hidden",
  },
});
