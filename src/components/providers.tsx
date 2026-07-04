"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { Toaster } from "sonner";
import { api } from "@/lib/api";
import type { UserPublic } from "@/lib/data";

/* ------------------------------- Theme ------------------------------- */
type Theme = "light" | "dark";
type ThemeCtx = { theme: Theme; toggle: () => void; setTheme: (t: Theme) => void };

const ThemeContext = createContext<ThemeCtx | null>(null);

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within Providers");
  return ctx;
}

/* ------------------------------- Auth ------------------------------- */
type AuthCtx = {
  user: UserPublic | null;
  loading: boolean;
  setUser: (u: UserPublic | null) => void;
  refresh: () => Promise<void>;
};

const AuthContext = createContext<AuthCtx | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within Providers");
  return ctx;
}

/* ----------------------------- Providers ---------------------------- */
export function Providers({
  children,
  initialUser,
}: {
  children: ReactNode;
  initialUser?: UserPublic | null;
}) {
  const [theme, setThemeState] = useState<Theme>("light");
  const [user, setUser] = useState<UserPublic | null>(initialUser ?? null);
  const [loading, setLoading] = useState(!initialUser);

  useEffect(() => {
    let stored: Theme | null = null;
    if (typeof window !== "undefined") {
      const raw = localStorage.getItem("cc-theme");
      if (raw === "light" || raw === "dark") stored = raw;
    }
    const prefersDark =
      typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches;
    setThemeState(stored ?? (prefersDark ? "dark" : "light"));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setTheme = useCallback((t: Theme) => {
    setThemeState(t);
    try {
      localStorage.setItem("cc-theme", t);
    } catch {
      /* ignore */
    }
  }, []);

  const toggle = useCallback(
    () => setTheme(theme === "dark" ? "light" : "dark"),
    [theme, setTheme],
  );

  const refresh = useCallback(async () => {
    try {
      const data = await api<{ user: UserPublic }>("/api/auth/me");
      setUser(data.user);
    } catch {
      setUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!initialUser) refresh();
  }, [initialUser, refresh]);

  const themeValue = useMemo(() => ({ theme, toggle, setTheme }), [theme, toggle, setTheme]);
  const authValue = useMemo(() => ({ user, loading, setUser, refresh }), [user, loading, refresh]);

  return (
    <ThemeContext.Provider value={themeValue}>
      <AuthContext.Provider value={authValue}>
        {children}
        <Toaster position="top-right" richColors closeButton theme={theme} />
      </AuthContext.Provider>
    </ThemeContext.Provider>
  );
}
