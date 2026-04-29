import React from "react";

export class AppErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("goodlog:error-boundary", {
          detail: { error, errorInfo },
        }),
      );
    }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? (
        <div style={{ padding: "32px", fontFamily: "system-ui, sans-serif", color: "#102119" }}>
          Something went wrong. Please refresh the page.
        </div>
      );
    }

    return this.props.children;
  }
}
