"use client";

import { createContext, useContext, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";

type Theme = "dark" | "light";

const STORAGE_KEY = "taha-theme";
const listeners = new Set<() => void>();

function getSnapshot(): Theme {
  if (typeof window === "undefined") return "dark";
  return window.localStorage.getItem(STORAGE_KEY) === "light" ? "light" : "dark";
}

function getServerSnapshot(): Theme {
  return "dark";
}

function subscribe(callback: () => void) {
  listeners.add(callback);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener("storage", onStorage);
  };
}

function setStoredTheme(next: Theme) {
  window.localStorage.setItem(STORAGE_KEY, next);
  document.documentElement.dataset.theme = next;
  listeners.forEach((listener) => listener());
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (callback: () => void) => { finished: Promise<void> };
};

const ThemeContext = createContext<{
  theme: Theme;
  toggle: (origin?: HTMLElement | null) => void;
}>({
  theme: "dark",
  toggle: () => {},
});

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggle = (origin?: HTMLElement | null) => {
    const root = document.documentElement;
    if (root.dataset.themeTransition) return;

    const next: Theme = getSnapshot() === "dark" ? "light" : "dark";
    const rect = origin?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    root.style.setProperty("--vt-x", `${x}px`);
    root.style.setProperty("--vt-y", `${y}px`);
    root.style.setProperty("--vt-r", `${radius}px`);

    const viewDoc = document as ViewTransitionDocument;
    if (typeof viewDoc.startViewTransition === "function") {
      root.dataset.themeTransition = "vt";
      let applied = false;
      const apply = () => {
        if (applied) return;
        applied = true;
        flushSync(() => {
          setStoredTheme(next);
        });
      };
      const transition = viewDoc.startViewTransition(() => apply());
      const safety = window.setTimeout(() => {
        if (!applied) {
          apply();
          delete root.dataset.themeTransition;
        }
      }, 160);
      transition.finished.finally(() => {
        window.clearTimeout(safety);
        delete root.dataset.themeTransition;
      });
      return;
    }

    root.dataset.themeTransition = "css";
    const ripple = document.createElement("span");
    ripple.className = "theme-ripple";
    ripple.style.left = `${x}px`;
    ripple.style.top = `${y}px`;
    ripple.style.setProperty("--ripple-r", `${radius}px`);
    document.body.appendChild(ripple);
    window.setTimeout(() => {
      setStoredTheme(next);
    }, 90);
    window.setTimeout(() => {
      ripple.remove();
      delete root.dataset.themeTransition;
    }, 900);
  };

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
