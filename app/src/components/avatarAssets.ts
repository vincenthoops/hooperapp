// React Native's bundler needs static require() calls, so every generated
// avatar layer PNG must be listed explicitly here rather than built from a
// dynamic path. Keys match ShopItem.assetKey (and "base_body" for the base).
export const AVATAR_ASSETS: Record<string, any> = {
  base_body: require("../../assets/avatar/base_body.png"),

  shirt_grey: require("../../assets/avatar/shirt_grey.png"),
  shirt_black: require("../../assets/avatar/shirt_black.png"),
  shirt_white: require("../../assets/avatar/shirt_white.png"),
  shirt_red: require("../../assets/avatar/shirt_red.png"),
  shirt_blue: require("../../assets/avatar/shirt_blue.png"),

  shorts_black: require("../../assets/avatar/shorts_black.png"),
  shorts_white: require("../../assets/avatar/shorts_white.png"),
  shorts_red: require("../../assets/avatar/shorts_red.png"),
  shorts_blue: require("../../assets/avatar/shorts_blue.png"),

  shoes_classic: require("../../assets/avatar/shoes_classic.png"),
  shoes_red: require("../../assets/avatar/shoes_red.png"),
  shoes_blue: require("../../assets/avatar/shoes_blue.png"),
  shoes_gold: require("../../assets/avatar/shoes_gold.png"),

  hat_headband_black: require("../../assets/avatar/hat_headband_black.png"),
  hat_headband_red: require("../../assets/avatar/hat_headband_red.png"),
  hat_cap_black: require("../../assets/avatar/hat_cap_black.png"),
  hat_cap_snapback: require("../../assets/avatar/hat_cap_snapback.png"),
};
