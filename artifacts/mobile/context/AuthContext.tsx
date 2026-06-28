import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";

const OWNER_EMAIL = "rakersonix77@gmail.com";
const OWNER_PASS = "12345678@";
const OWNER_KEY = "@rakersonix_owner_session_v1";

export type OwnerSession = {
  email: string;
  loginAt: string;
  plan: "LEGEND";
};

type AuthContextType = {
  session: OwnerSession | null;
  isOwner: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType>({
  session: null,
  isOwner: false,
  loading: true,
  login: async () => ({ ok: false }),
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<OwnerSession | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(OWNER_KEY).then((raw) => {
      if (raw) {
        try { setSession(JSON.parse(raw)); } catch {}
      }
      setLoading(false);
    });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    if (email.trim().toLowerCase() !== OWNER_EMAIL || password !== OWNER_PASS) {
      return { ok: false, error: "Nieprawidłowy email lub hasło właściciela." };
    }
    const s: OwnerSession = { email: OWNER_EMAIL, loginAt: new Date().toISOString(), plan: "LEGEND" };
    await AsyncStorage.setItem(OWNER_KEY, JSON.stringify(s));
    setSession(s);
    return { ok: true };
  }, []);

  const logout = useCallback(async () => {
    await AsyncStorage.removeItem(OWNER_KEY);
    setSession(null);
  }, []);

  return (
    <AuthContext.Provider value={{ session, isOwner: !!session, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
