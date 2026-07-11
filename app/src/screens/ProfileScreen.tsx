import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { api } from "../api/client";
import { AvatarEquip } from "../api/types";
import { useAuth } from "../context/AuthContext";
import { AvatarView } from "../components/AvatarView";
import { CoinBadge } from "../components/CoinBadge";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors, spacing } from "../theme";

export function ProfileScreen() {
  const { user, logout } = useAuth();
  const [equip, setEquip] = useState<AvatarEquip | null>(null);

  useFocusEffect(
    useCallback(() => {
      api.get<AvatarEquip>("/avatar").then(setEquip);
    }, [])
  );

  return (
    <View style={styles.container}>
      <AvatarView equip={equip} size={220} />
      <Text style={styles.name}>{user?.displayName}</Text>
      <Text style={styles.email}>{user?.email}</Text>
      <View style={{ marginTop: spacing(2) }}>
        <CoinBadge coins={user?.coins ?? 0} />
      </View>
      <PrimaryButton label="Log Out" variant="outline" onPress={logout} style={{ marginTop: spacing(4), width: 180 }} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center", padding: spacing(3) },
  name: { color: colors.text, fontSize: 22, fontWeight: "800", marginTop: spacing(2) },
  email: { color: colors.textMuted, fontSize: 13, marginTop: spacing(0.5) },
});
