"use client";

import { createContext, useContext, useMemo, useSyncExternalStore } from "react";

const ThemeContext = createContext(null);
const themeStorageKey = "portfolio-theme";

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

function getThemeSnapshot() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function subscribeToTheme(onChange) {
  function handleStorage(event) {
    if (event.key === themeStorageKey) onChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener("portfolio-theme-change", onChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener("portfolio-theme-change", onChange);
  };
}

export function useTheme() {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error("useTheme must be used within ThemeProvider");
  }

  return context;
}

export default function ThemeProvider({ children }) {
  const theme = useSyncExternalStore(subscribeToTheme, getThemeSnapshot, () => "light");

  const value = useMemo(() => ({
    theme,
    toggleTheme() {
      const nextTheme = getThemeSnapshot() === "dark" ? "light" : "dark";
      applyTheme(nextTheme);
      window.localStorage.setItem(themeStorageKey, nextTheme);
      window.dispatchEvent(new Event("portfolio-theme-change"));
    },
  }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
