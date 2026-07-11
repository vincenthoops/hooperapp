import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { AppStackParamList } from "./types";
import { MainTabs } from "./MainTabs";
import { SubmitFilmScreen } from "../screens/SubmitFilmScreen";
import { WorkoutDetailScreen } from "../screens/WorkoutDetailScreen";
import { colors } from "../theme";

const Stack = createNativeStackNavigator<AppStackParamList>();

export function AppStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerShadowVisible: false,
      }}
    >
      <Stack.Screen name="Tabs" component={MainTabs} options={{ headerShown: false }} />
      <Stack.Screen name="SubmitFilm" component={SubmitFilmScreen} options={{ title: "Submit Film" }} />
      <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} options={{ title: "Workout" }} />
    </Stack.Navigator>
  );
}
