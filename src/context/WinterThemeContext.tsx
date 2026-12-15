import React, { useEffect, useState, useCallback } from "react";
import { WinterThemeContext, WINTER_STORAGE_KEY } from "./winterThemeStore";

export const WinterThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isWinterMode, setIsWinterMode] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    try {
      const saved = window.localStorage.getItem(WINTER_STORAGE_KEY);
      return saved === null ? true : saved === "true";
    } catch {
      return true;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isWinterMode) {
      root.classList.add("winter-theme");
    } else {
      root.classList.remove("winter-theme");
    }

    try {
      window.localStorage.setItem(WINTER_STORAGE_KEY, String(isWinterMode));
    } catch {
      // Ignore storage errors in restricted browsing modes
    }
  }, [isWinterMode]);

  const toggleWinterMode = useCallback(() => {
    setIsWinterMode((prev) => !prev);
  }, []);

  const setWinterMode = useCallback((enabled: boolean) => {
    setIsWinterMode(enabled);
  }, []);

  return (
    <WinterThemeContext.Provider value={{ isWinterMode, toggleWinterMode, setWinterMode }}>
      {children}
    </WinterThemeContext.Provider>
  );
};
