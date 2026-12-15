import { createContext, useContext } from "react";

export interface WinterThemeContextValue {
  isWinterMode: boolean;
  toggleWinterMode: () => void;
  setWinterMode: (enabled: boolean) => void;
}

export const WINTER_STORAGE_KEY = "portfolio-winter-mode";

export const WinterThemeContext = createContext<WinterThemeContextValue>({
  isWinterMode: true,
  toggleWinterMode: () => {},
  setWinterMode: () => {},
});

export const useWinterTheme = () => useContext(WinterThemeContext);
