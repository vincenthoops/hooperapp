import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, FlatList, Pressable, Image, Alert } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api, ApiError } from "../api/client";
import { AvatarEquip, EquipSlot, ShopItem } from "../api/types";
import { useAuth } from "../context/AuthContext";
import { AVATAR_ASSETS } from "../components/avatarAssets";
import { colors, spacing, radius, rarityColors } from "../theme";
import { PrimaryButton } from "../components/PrimaryButton";
import { CoinBadge } from "../components/CoinBadge";

const SLOTS: { value: EquipSlot; label: string }[] = [
  { value: "SHIRT", label: "Shirts" },
  { value: "SHORTS", label: "Shorts" },
  { value: "SHOES", label: "Shoes" },
  { value: "HAT", label: "Hats" },
];

const SLOT_FIELD: Record<EquipSlot, keyof AvatarEquip> = {
  SHIRT: "shirtSlug",
  SHORTS: "shortsSlug",
  SHOES: "shoesSlug",
  HAT: "hatSlug",
};

export function ShopScreen() {
  const { user, applyCoins } = useAuth();
  const [slot, setSlot] = useState<EquipSlot>("SHIRT");
  const [items, setItems] = useState<ShopItem[]>([]);
  const [equip, setEquip] = useState<AvatarEquip | null>(null);
  const [busySlug, setBusySlug] = useState<string | null>(null);

  const load = useCallback(async () => {
    const [itemsRes, equipRes] = await Promise.all([api.get<ShopItem[]>("/shop"), api.get<AvatarEquip>("/avatar")]);
    setItems(itemsRes);
    setEquip(equipRes);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  async function handleBuy(item: ShopItem) {
    setBusySlug(item.slug);
    try {
      const res = await api.post<{ coins: number }>(`/shop/${item.slug}/purchase`);
      applyCoins(res.coins);
      setItems((prev) => prev.map((i) => (i.slug === item.slug ? { ...i, owned: true } : i)));
    } catch (e) {
      Alert.alert("Couldn't buy item", e instanceof ApiError ? e.message : "Something went wrong");
    } finally {
      setBusySlug(null);
    }
  }

  async function handleEquip(item: ShopItem) {
    setBusySlug(item.slug);
    try {
      const isEquipped = equip?.[SLOT_FIELD[item.slot]] === item.slug;
      const res = await api.post<AvatarEquip>("/avatar/equip", { slot: item.slot, slug: isEquipped ? null : item.slug });
      setEquip(res);
    } finally {
      setBusySlug(null);
    }
  }

  const filtered = items.filter((i) => i.slot === slot);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Shop</Text>
        <CoinBadge coins={user?.coins ?? 0} />
      </View>

      <View style={styles.tabRow}>
        {SLOTS.map((s) => (
          <Pressable key={s.value} onPress={() => setSlot(s.value)} style={[styles.tab, slot === s.value && styles.tabActive]}>
            <Text style={[styles.tabText, slot === s.value && styles.tabTextActive]}>{s.label}</Text>
          </Pressable>
        ))}
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(i) => i.id}
        numColumns={2}
        columnWrapperStyle={{ gap: spacing(1.5) }}
        contentContainerStyle={{ gap: spacing(1.5), paddingBottom: spacing(4) }}
        renderItem={({ item }) => {
          const isEquipped = equip?.[SLOT_FIELD[item.slot]] === item.slug;
          const busy = busySlug === item.slug;
          return (
            <View style={styles.card}>
              <View style={[styles.swatch, { borderColor: rarityColors[item.rarity] }]}>
                {AVATAR_ASSETS[item.assetKey] && (
                  <Image source={AVATAR_ASSETS[item.assetKey]} style={styles.itemImage} resizeMode="contain" />
                )}
              </View>
              <Text style={styles.itemName}>{item.name}</Text>
              <Text style={[styles.itemRarity, { color: rarityColors[item.rarity] }]}>{item.rarity}</Text>
              {item.owned ? (
                <PrimaryButton
                  label={isEquipped ? "Unequip" : "Equip"}
                  variant={isEquipped ? "outline" : "secondary"}
                  loading={busy}
                  onPress={() => handleEquip(item)}
                  style={styles.itemButton}
                />
              ) : (
                <PrimaryButton
                  label={`${item.price} coins`}
                  loading={busy}
                  disabled={(user?.coins ?? 0) < item.price}
                  onPress={() => handleBuy(item)}
                  style={styles.itemButton}
                />
              )}
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing(2.5) },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing(2) },
  title: { color: colors.text, fontSize: 22, fontWeight: "800" },
  tabRow: { flexDirection: "row", gap: spacing(1), marginBottom: spacing(2), flexWrap: "wrap" },
  tab: {
    paddingVertical: spacing(0.75),
    paddingHorizontal: spacing(1.5),
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  tabActive: { backgroundColor: colors.accent, borderColor: colors.accent },
  tabText: { color: colors.textMuted, fontWeight: "600", fontSize: 13 },
  tabTextActive: { color: "#fff" },
  card: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(1.5),
    alignItems: "center",
  },
  swatch: {
    width: "100%",
    aspectRatio: 1,
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.sm,
    borderWidth: 2,
    marginBottom: spacing(1),
    overflow: "hidden",
  },
  itemImage: { width: "100%", height: "100%" },
  itemName: { color: colors.text, fontWeight: "700", fontSize: 13, textAlign: "center" },
  itemRarity: { fontSize: 11, fontWeight: "700", textTransform: "uppercase", marginTop: spacing(0.25), marginBottom: spacing(1) },
  itemButton: { width: "100%", paddingVertical: spacing(1) },
});
