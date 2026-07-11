import React, { useCallback, useState } from "react";
import { View, Text, StyleSheet, FlatList, ActivityIndicator } from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "../navigation/types";
import { api } from "../api/client";
import { Drill, Workout } from "../api/types";
import { useAuth } from "../context/AuthContext";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors, spacing, radius } from "../theme";

type Props = NativeStackScreenProps<AppStackParamList, "WorkoutDetail">;

export function WorkoutDetailScreen({ route }: Props) {
  const { workoutId } = route.params;
  const { applyCoins } = useAuth();
  const [workout, setWorkout] = useState<Workout | null>(null);
  const [completingId, setCompletingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await api.get<Workout>(`/workouts/${workoutId}`);
    setWorkout(res);
  }, [workoutId]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load])
  );

  async function completeDrill(drill: Drill) {
    setCompletingId(drill.id);
    try {
      const res = await api.post<{ drill: Drill; coins: number }>(`/workouts/drills/${drill.id}/complete`);
      applyCoins(res.coins);
      setWorkout((prev) =>
        prev ? { ...prev, drills: prev.drills.map((d) => (d.id === drill.id ? res.drill : d)) } : prev
      );
    } finally {
      setCompletingId(null);
    }
  }

  if (!workout) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.text} />
      </View>
    );
  }

  const allDone = workout.drills.every((d) => d.completed);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{workout.title}</Text>
      <Text style={styles.summary}>{workout.aiSummary}</Text>

      <FlatList
        data={workout.drills}
        keyExtractor={(d) => d.id}
        contentContainerStyle={{ paddingBottom: spacing(4) }}
        ListHeaderComponent={allDone ? <Text style={styles.doneBanner}>Workout complete — nice work!</Text> : null}
        renderItem={({ item }) => (
          <View style={[styles.drillCard, item.completed && styles.drillCardDone]}>
            <View style={{ flex: 1 }}>
              <Text style={styles.drillName}>{item.name}</Text>
              <Text style={styles.drillDesc}>{item.description}</Text>
              <Text style={styles.drillMeta}>
                {item.sets} sets × {item.durationSeconds ? `${item.durationSeconds}s` : `${item.reps} reps`} · +{item.coinReward} coins
              </Text>
            </View>
            <PrimaryButton
              label={item.completed ? "Done" : "Complete"}
              variant={item.completed ? "outline" : "primary"}
              disabled={item.completed}
              loading={completingId === item.id}
              onPress={() => completeDrill(item)}
              style={{ minWidth: 100 }}
            />
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing(2.5) },
  center: { flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center" },
  title: { color: colors.text, fontSize: 22, fontWeight: "800" },
  summary: { color: colors.textMuted, fontSize: 14, marginTop: spacing(1), marginBottom: spacing(2.5) },
  doneBanner: {
    color: colors.success,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: spacing(2),
  },
  drillCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.surface,
    borderRadius: radius.md,
    borderWidth: 1,
    borderColor: colors.border,
    padding: spacing(2),
    marginBottom: spacing(1.5),
    gap: spacing(1.5),
  },
  drillCardDone: { opacity: 0.6 },
  drillName: { color: colors.text, fontWeight: "700", fontSize: 15 },
  drillDesc: { color: colors.textMuted, fontSize: 12, marginTop: spacing(0.5) },
  drillMeta: { color: colors.coin, fontSize: 12, fontWeight: "700", marginTop: spacing(0.75) },
});
