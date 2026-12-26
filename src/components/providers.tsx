"use client";

import React, {
  createContext,
  useContext,
  useState,
  useSyncExternalStore,
} from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { MotionConfig } from "motion/react";

interface AnimationContextValue {
  animationsEnabled: boolean;
  prefersReducedMotion: boolean;
  toggleAnimations: () => void;
}

const AnimationContext = createContext<AnimationContextValue>({
  animationsEnabled: true,
  prefersReducedMotion: false,
  toggleAnimations: () => {},
});

const emptySubscribe = () => () => {};

function subscribeReducedMotion(callback: () => void) {
  const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
  mql.addEventListener("change", callback);
  return () => mql.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function useReducedMotionPreference() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function useMounted() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export function useAnimationSettings() {
  return useContext(AnimationContext);
}

function AnimationProvider({ children }: { children: React.ReactNode }) {
  const prefersReducedMotion = useReducedMotionPreference();
  const [userDisabled, setUserDisabled] = useState(false);

  const animationsEnabled = !prefersReducedMotion && !userDisabled;

  const toggleAnimations = () => {
    if (prefersReducedMotion) return;
    setUserDisabled((prev) => !prev);
  };

  return (
    <AnimationContext.Provider
      value={{ animationsEnabled, prefersReducedMotion, toggleAnimations }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AnimationContext.Provider>
  );
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem={false}
      disableTransitionOnChange
    >
      <AnimationProvider>{children}</AnimationProvider>
    </NextThemesProvider>
  );
}
