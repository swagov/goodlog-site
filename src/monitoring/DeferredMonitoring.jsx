import { useEffect, useState } from "react";

const scheduleIdleTask = (callback) => {
  if (typeof window === "undefined") {
    return () => {};
  }

  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(callback, { timeout: 1200 });
    return () => window.cancelIdleCallback?.(id);
  }

  const timeoutId = window.setTimeout(callback, 600);
  return () => window.clearTimeout(timeoutId);
};

export const DeferredMonitoring = () => {
  const [AnalyticsComponent, setAnalyticsComponent] = useState(null);

  useEffect(() => {
    const isLocalHost =
      typeof window !== "undefined" &&
      ["localhost", "127.0.0.1"].includes(window.location.hostname);

    let cancelled = false;

    const cancelIdle = scheduleIdleTask(async () => {
      if (cancelled) return;

      const [{ initializeClientMonitoring }, analyticsModule] = await Promise.all([
        import("./sentry.client"),
        isLocalHost ? Promise.resolve(null) : import("@vercel/analytics/react"),
      ]);

      if (cancelled) return;

      initializeClientMonitoring();
      if (analyticsModule?.Analytics) {
        setAnalyticsComponent(() => analyticsModule.Analytics);
      }
    });

    return () => {
      cancelled = true;
      cancelIdle();
    };
  }, []);

  return AnalyticsComponent ? <AnalyticsComponent /> : null;
};
