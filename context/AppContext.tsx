"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";

// --- Dummy state shape (replace with your actual state later) ---
export interface AppState {
  /** Example: replace with real user/auth data */
  user: { id: string; name: string } | null;
  /** Example: replace with real feature flags or app config */
  config: Record<string, unknown>;
}

export interface AppContextValue {
  state: AppState;
  setUser: (user: AppState["user"]) => void;
  setConfig: (config: Partial<AppState["config"]>) => void;
  /** Example: reset to initial state */
  reset: () => void;
}

const initialState: AppState = {
  user: null,
  config: {},
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(initialState);

  const setUser = useCallback((user: AppState["user"]) => {
    setState((prev) => ({ ...prev, user }));
  }, []);

  const setConfig = useCallback((config: Partial<AppState["config"]>) => {
    setState((prev) => ({
      ...prev,
      config: { ...prev.config, ...config },
    }));
  }, []);

  const reset = useCallback(() => {
    setState(initialState);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({ state, setUser, setConfig, reset }),
    [state, setUser, setConfig, reset]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext(): AppContextValue {
  const ctx = useContext(AppContext);
  if (ctx == null) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return ctx;
}
