import React from "react";
import ReactDOM from "react-dom/client";
import GoodLog from "./landing/GoodLog";
import { AppErrorBoundary } from "./landing/components/AppErrorBoundary";
import { DeferredMonitoring } from "./monitoring/DeferredMonitoring";
import "./styles/tailwind.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppErrorBoundary
      fallback={(
        <div style={{ padding: "32px", fontFamily: "system-ui, sans-serif", color: "#102119" }}>
          Something went wrong. Please refresh the page.
        </div>
      )}
    >
      <>
        <GoodLog />
        <DeferredMonitoring />
      </>
    </AppErrorBoundary>
  </React.StrictMode>,
);
