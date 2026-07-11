import React from "react";
import { View, Image, StyleSheet } from "react-native";
import { AvatarEquip } from "../api/types";
import { AVATAR_ASSETS } from "./avatarAssets";
import { colors } from "../theme";

interface Props {
  equip: AvatarEquip | null;
  /** Diameter of the circle frame, in pixels. */
  size?: number;
  circleColor?: string;
}

const SPRITE_ASPECT = 320 / 160; // grid is 16 wide x 32 tall

export function AvatarView({ equip, size = 160, circleColor = colors.primary }: Props) {
  // Fit the sprite's height to the circle (with a little breathing room)
  // rather than its width, since the sprite is much taller than it is wide.
  const spriteHeight = size * 0.92;
  const spriteWidth = spriteHeight / SPRITE_ASPECT;
  const layers = [
    "base_body",
    equip?.shortsSlug,
    equip?.shoesSlug,
    equip?.shirtSlug,
    equip?.hatSlug,
  ].filter((key): key is string => !!key && !!AVATAR_ASSETS[key]);

  return (
    <View style={[styles.circle, { width: size, height: size, borderRadius: size / 2, backgroundColor: circleColor }]}>
      <View style={{ width: spriteWidth, height: spriteHeight }}>
        {layers.map((key) => (
          <Image key={key} source={AVATAR_ASSETS[key]} style={styles.layer} resizeMode="contain" />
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
  layer: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
  },
});
