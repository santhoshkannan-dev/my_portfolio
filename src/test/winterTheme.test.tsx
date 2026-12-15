import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { WinterThemeProvider } from "@/context/WinterThemeContext";
import { useWinterTheme, WINTER_STORAGE_KEY } from "@/context/winterThemeStore";

const createMemoryStorage = () => {
  let store: Record<string, string> = {};
  return {
    getItem: (key: string) => (key in store ? store[key] : null),
    setItem: (key: string, value: string) => {
      store[key] = String(value);
    },
    removeItem: (key: string) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
    get length() {
      return Object.keys(store).length;
    },
    key: (index: number) => Object.keys(store)[index] ?? null,
  } as Storage;
};

const WinterProbe = () => {
  const { isWinterMode, toggleWinterMode } = useWinterTheme();
  return (
    <button type="button" onClick={toggleWinterMode}>
      {isWinterMode ? "winter-on" : "winter-off"}
    </button>
  );
};

describe("WinterThemeProvider", () => {
  let memoryStorage: Storage;

  beforeEach(() => {
    memoryStorage = createMemoryStorage();
    Object.defineProperty(window, "localStorage", {
      writable: true,
      configurable: true,
      value: memoryStorage,
    });
    document.documentElement.classList.remove("winter-theme");
  });

  it("enables winter theme by default and toggles cleanly", () => {
    render(
      <WinterThemeProvider>
        <WinterProbe />
      </WinterThemeProvider>
    );

    const btn = screen.getByRole("button");
    expect(btn).toHaveTextContent("winter-on");
    expect(document.documentElement.classList.contains("winter-theme")).toBe(true);
    expect(memoryStorage.getItem(WINTER_STORAGE_KEY)).toBe("true");

    fireEvent.click(btn);
    expect(btn).toHaveTextContent("winter-off");
    expect(document.documentElement.classList.contains("winter-theme")).toBe(false);
    expect(memoryStorage.getItem(WINTER_STORAGE_KEY)).toBe("false");
  });

  it("respects persisted preference from localStorage", () => {
    memoryStorage.setItem(WINTER_STORAGE_KEY, "false");
    render(
      <WinterThemeProvider>
        <WinterProbe />
      </WinterThemeProvider>
    );

    expect(screen.getByRole("button")).toHaveTextContent("winter-off");
    expect(document.documentElement.classList.contains("winter-theme")).toBe(false);
  });
});
