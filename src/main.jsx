import React from "react";
import ReactDOM from "react-dom/client";
import * as Sentry from "@sentry/react";
import { Analytics } from "@vercel/analytics/react";
import GoodLog from "./landing/GoodLog";
import { initializeClientMonitoring } from "./monitoring/sentry.client";
import "./styles/tailwind.css";

initializeClientMonitoring();

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Sentry.ErrorBoundary
      fallback={(
        <div style={{ padding: "32px", fontFamily: "system-ui, sans-serif", color: "#102119" }}>
          Something went wrong. Please refresh the page.
        </div>
      )}
      showDialog={false}
    >
      <>
        <GoodLog />
        <Analytics />
      </>
    </Sentry.ErrorBoundary>
  </React.StrictMode>,
);
