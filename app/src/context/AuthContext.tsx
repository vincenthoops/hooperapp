import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { api, setAuthToken } from "../api/client";
import { User } from "../api/types";

const TOKEN_KEY = "hooperapp.token";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signup: (email: string, password: string, displayName: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  applyCoins: (coins: number) => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const stored = await AsyncStorage.getItem(TOKEN_KEY);
      if (stored) {
        setAuthToken(stored);
        try {
          const me = await api.get<User>("/auth/me");
          setUser(me);
        } catch {
          await AsyncStorage.removeItem(TOKEN_KEY);
          setAuthToken(null);
        }
      }
      setLoading(false);
    })();
  }, []);

  const persistSession = useCallback(async (token: string, user: User) => {
    await AsyncStorage.setItem(TOKEN_KEY, token);
    setAuthToken(token);
    setUser(user);
  }, []);

  const signup = useCallback(
    async (email: string, password: string, displayName: string) => {
      const res = await api.post<{ token: string; user: User }>("/auth/signup", { email, password, displayName });
      await persistSession(res.token, res.user);
    },
    [persistSession]
  );

  const login = useCallback(
    async (email: string, password: string) => {
      const res = await api.post<{ token: string; user: User }>("/auth/login", { email, password });
      await persistSession(res.token, res.user);
    },
    [persistSession]
  );

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
    setAuthToken(null);
    setUser(null);
  }, []);

  const refreshUser = useCallback(async () => {
    const me = await api.get<User>("/auth/me");
    setUser(me);
  }, []);

  const applyCoins = useCallback((coins: number) => {
    setUser((prev) => (prev ? { ...prev, coins } : prev));
  }, []);

  const value = useMemo(
    () => ({ user, loading, signup, login, logout, refreshUser, applyCoins }),
    [user, loading, signup, login, logout, refreshUser, applyCoins]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
