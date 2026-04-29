import { useEffect, useRef, useState } from "react";

const observerRegistry = new Map();

const normalizeOptions = (input) => {
  if (typeof input === "number") {
    return { threshold: input, rootMargin: "0px" };
  }

  return {
    threshold: input?.threshold ?? 0.12,
    rootMargin: input?.rootMargin ?? "0px",
  };
};

const getObserverEntry = (input) => {
  if (typeof window === "undefined") {
    return null;
  }

  const { threshold, rootMargin } = normalizeOptions(input);
  const key = `${threshold}|${rootMargin}`;
  const existingEntry = observerRegistry.get(key);
  if (existingEntry) {
    return existingEntry;
  }

  const callbacks = new Map();

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        const callback = callbacks.get(entry.target);
        if (!callback) {
          return;
        }

        callback();
        callbacks.delete(entry.target);
        observer.unobserve(entry.target);
      });
    },
    { threshold, rootMargin },
  );

  const entry = { observer, callbacks };
  observerRegistry.set(key, entry);
  return entry;
};

export const useInView = (input = 0.12) => {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);
  const { threshold, rootMargin } = normalizeOptions(input);

  useEffect(() => {
    const element = ref.current;
    if (!element || isVisible) {
      return undefined;
    }

    const observerEntry = getObserverEntry(threshold);
    if (!observerEntry) {
      return undefined;
    }

    const reveal = () => setIsVisible(true);
    observerEntry.callbacks.set(element, reveal);
    observerEntry.observer.observe(element);

    return () => {
      observerEntry.callbacks.delete(element);
      observerEntry.observer.unobserve(element);
    };
  }, [isVisible, rootMargin, threshold]);

  return [ref, isVisible];
};
