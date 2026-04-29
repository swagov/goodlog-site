import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

const getServerSnapshot = () => false;

const getMediaQuery = () => {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return null;
  }

  return window.matchMedia(QUERY);
};

const subscribe = (onStoreChange) => {
  const mediaQuery = getMediaQuery();
  if (!mediaQuery) {
    return () => {};
  }

  const handleChange = () => onStoreChange();

  if (typeof mediaQuery.addEventListener === "function") {
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }

  mediaQuery.addListener(handleChange);
  return () => mediaQuery.removeListener(handleChange);
};

const getSnapshot = () => getMediaQuery()?.matches ?? false;

export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
