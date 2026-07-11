import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, FlatList, RefreshControl, Pressable } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { HomeScreenProps } from "../navigation/types";
import { useAuth } from "../context/AuthContext";
import { api } from "../api/client";
import { AvatarEquip, FilmSubmission } from "../api/types";
import { AvatarView } from "../components/AvatarView";
import { CoinBadge } from "../components/CoinBadge";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors, spacing, radius } from "../theme";

type Props = HomeScreenProps;

export function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const [equip, setEquip] = useState<AvatarEquip | null>(null);
  const [films, setFilms] = useState<FilmSubmission[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const [equipRes, filmsRes] = await Promise.all([
      api.get<AvatarEquip>("/avatar"),
      api.get<FilmSubmission[]>("/films"),
    ]);
    setEquip(equipRes);
    setFilms(filmsRes);
    setLoading(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  const completedDrills = (f: FilmSubmission) => f.workout?.drills.filter((d) => d.completed).length ?? 0;
  const totalDrills = (f: FilmSubmission) => f.workout?.drills.length ?? 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back,</Text>
          <Text style={styles.name}>{user?.displayName}</Text>
        </View>
        <CoinBadge coins={user?.coins ?? 0} />
      </View>

      <View style={styles.avatarRow}>
        <AvatarView equip={equip} size={160} />
        <View style={{ flex: 1, marginLeft: spacing(2) }}>
          <Text style={styles.cta}>Got new film?</Text>
          <Text style={styles.ctaSub}>Submit it and get a custom workout built from what the AI sees.</Text>
          <PrimaryButton label="Submit Film" onPress={() => navigation.navigate("SubmitFilm")} style={{ marginTop: spacing(1.5) }} />
        </View>
      </View>

      <Text style={styles.sectionTitle}>Your Workouts</Text>
      <FlatList
        data={films}
        keyExtractor={(item) => item.id}
        refreshControl={<RefreshControl refreshing={loading} onRefresh={load} tintColor={colors.text} />}
        contentContainerStyle={{ paddingBottom: spacing(4) }}
        ListEmptyComponent={
          !loading ? <Text style={styles.empty}>No film submitted yet — send in your first clip to get a workout.</Text> : null
        }
        renderItem={({ item }) => (
          <Pressable
            style={styles.card}
            disabled={!item.workout}
            onPress={() => item.workout && navigation.navigate("WorkoutDetail", { workoutId: item.workout.id })}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.workout?.title ?? item.title}</Text>
              <Text style={styles.cardSub}>{item.focusArea} · {item.status}</Text>
            </View>
            {item.workout && (
              <View style={styles.progressPill}>
                <Text style={styles.progressText}>
                  {completedDrills(item)}/{totalDrills(item)}
                </Text>
              </View>
            )}
          </Pressable>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing(2.5) },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: spacing(2) },
  greeting: { color: colors.textMuted, fontSize: 14 },
  name: { color: colors.text, fontSize: 22, fontWeight: "800" },
  avatarRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.lg,
    padding: spacing(2),
    marginBottom: spacing(3),
    borderWidth: 1,
    borderColor: colors.border,
  },
  cta: { color: colors.text, fontWeight: "700", fontSize: 16 },
  ctaSub: { color: colors.textMuted, fontSize: 13, marginTop: spacing(0.5) },
  sectionTitle: { color: colors.text, fontWeight: "700", fontSize: 16, marginBottom: spacing(1.5) },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    padding: spacing(2),
    marginBottom: spacing(1.5),
    borderWidth: 1,
    borderColor: colors.border,
  },
  cardTitle: { color: colors.text, fontWeight: "700", fontSize: 15 },
  cardSub: { color: colors.textMuted, fontSize: 12, marginTop: spacing(0.5) },
  progressPill: {
    backgroundColor: colors.surfaceAlt,
    borderRadius: radius.full,
    paddingVertical: spacing(0.5),
    paddingHorizontal: spacing(1.25),
  },
  progressText: { color: colors.text, fontWeight: "700", fontSize: 12 },
  empty: { color: colors.textMuted, textAlign: "center", marginTop: spacing(4) },
});
