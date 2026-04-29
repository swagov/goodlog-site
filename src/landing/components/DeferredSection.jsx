import { useEffect, useState } from "react";
import { useInView } from "../hooks/useInView";

const DEFAULT_PLACEHOLDER_HEIGHT = "900px";

export const DeferredSection = ({
  children,
  className = "",
  style,
  placeholderHeight = DEFAULT_PLACEHOLDER_HEIGHT,
  rootMargin = "320px 0px",
  threshold = 0.01,
}) => {
  const [ref, isVisible] = useInView({ threshold, rootMargin });
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
    }
  }, [isVisible]);

  return (
    <div
      ref={ref}
      className={className}
      style={{
        ...(shouldRender
          ? null
          : {
              minHeight: placeholderHeight,
              contentVisibility: "auto",
              containIntrinsicSize: placeholderHeight,
            }),
        ...style,
      }}
    >
      {shouldRender ? children : null}
    </div>
  );
};
