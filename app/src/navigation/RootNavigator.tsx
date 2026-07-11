import React from "react";
import { View, ActivityIndicator } from "react-native";
import { NavigationContainer, DarkTheme, Theme } from "@react-navigation/native";
import { useAuth } from "../context/AuthContext";
import { AuthStack } from "./AuthStack";
import { AppStack } from "./AppStack";
import { colors } from "../theme";

const navTheme: Theme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: colors.background,
    card: colors.surface,
    text: colors.text,
    border: colors.border,
    primary: colors.primary,
  },
};

export function RootNavigator() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.background, alignItems: "center", justifyContent: "center" }}>
        <ActivityIndicator color={colors.text} size="large" />
      </View>
    );
  }

  return <NavigationContainer theme={navTheme}>{user ? <AppStack /> : <AuthStack />}</NavigationContainer>;
}
