import React, { useState } from "react";
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable, Alert } from "react-native";
import * as ImagePicker from "expo-image-picker";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AppStackParamList } from "../navigation/types";
import { api, ApiError } from "../api/client";
import { FilmSubmission, FocusArea, Workout } from "../api/types";
import { PrimaryButton } from "../components/PrimaryButton";
import { colors, spacing, radius } from "../theme";

type Props = NativeStackScreenProps<AppStackParamList, "SubmitFilm">;

const FOCUS_AREAS: { value: FocusArea; label: string }[] = [
  { value: "SHOOTING", label: "Shooting" },
  { value: "BALLHANDLING", label: "Ballhandling" },
  { value: "CONDITIONING", label: "Conditioning" },
  { value: "DEFENSE", label: "Defense" },
  { value: "ATHLETICISM", label: "Athleticism" },
];

export function SubmitFilmScreen({ navigation }: Props) {
  const [title, setTitle] = useState("");
  const [focusArea, setFocusArea] = useState<FocusArea>("SHOOTING");
  const [notes, setNotes] = useState("");
  const [video, setVideo] = useState<ImagePicker.ImagePickerAsset | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function pickVideo() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission needed", "Allow access to your video library to submit film.");
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ["videos"], quality: 1 });
    if (!result.canceled && result.assets.length > 0) {
      setVideo(result.assets[0]);
    }
  }

  async function handleSubmit() {
    setSubmitting(true);
    try {
      const form = new FormData();
      form.append("title", title.trim() || "My film");
      form.append("focusArea", focusArea);
      if (notes.trim()) form.append("notes", notes.trim());
      if (video) {
        form.append("film", {
          uri: video.uri,
          name: video.fileName || "film.mp4",
          type: video.mimeType || "video/mp4",
        } as any);
      }

      const res = await api.postForm<{ submission: FilmSubmission; workout: Workout }>("/films", form);
      navigation.replace("WorkoutDetail", { workoutId: res.workout.id });
    } catch (e) {
      Alert.alert("Couldn't submit film", e instanceof ApiError ? e.message : "Something went wrong");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ padding: spacing(2.5), paddingBottom: spacing(6) }}>
      <Text style={styles.label}>Title</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Tuesday scrimmage"
        placeholderTextColor={colors.textMuted}
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>What should the AI focus on?</Text>
      <View style={styles.chipRow}>
        {FOCUS_AREAS.map((f) => (
          <Pressable
            key={f.value}
            onPress={() => setFocusArea(f.value)}
            style={[styles.chip, focusArea === f.value && styles.chipActive]}
          >
            <Text style={[styles.chipText, focusArea === f.value && styles.chipTextActive]}>{f.label}</Text>
          </Pressable>
        ))}
      </View>

      <Text style={styles.label}>Notes for the AI (optional)</Text>
      <TextInput
        style={[styles.input, styles.textarea]}
        placeholder="Anything specific happening in the clip?"
        placeholderTextColor={colors.textMuted}
        value={notes}
        onChangeText={setNotes}
        multiline
      />

      <Text style={styles.label}>Game film</Text>
      <Pressable style={styles.videoPicker} onPress={pickVideo}>
        <Text style={styles.videoPickerText}>{video ? video.fileName || "Video selected ✓" : "Choose a video from your library"}</Text>
      </Pressable>

      <PrimaryButton label="Submit to AI Coach" onPress={handleSubmit} loading={submitting} style={{ marginTop: spacing(3) }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  label: { color: colors.textMuted, fontSize: 13, fontWeight: "700", marginBottom: spacing(1), marginTop: spacing(2) },
  input: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    padding: spacing(1.75),
    fontSize: 16,
  },
  textarea: { minHeight: 90, textAlignVertical: "top" },
  chipRow: { flexDirection: "row", flexWrap: "wrap", gap: spacing(1) },
  chip: {
    paddingVertical: spacing(1),
    paddingHorizontal: spacing(1.75),
    borderRadius: radius.full,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipActive: { backgroundColor: colors.primary, borderColor: colors.primary },
  chipText: { color: colors.textMuted, fontWeight: "600" },
  chipTextActive: { color: "#fff" },
  videoPicker: {
    backgroundColor: colors.surface,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    borderColor: colors.border,
    padding: spacing(2.5),
    alignItems: "center",
  },
  videoPickerText: { color: colors.textMuted, fontWeight: "600" },
});
