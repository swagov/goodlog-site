import { useInView } from "../hooks/useInView";
import { usePrefersReducedMotion } from "../hooks/usePrefersReducedMotion";

export const Reveal = ({ children, delay = 0, className = "", style = {} }) => {
  const [ref, isVisible] = useInView();
  const prefersReducedMotion = usePrefersReducedMotion();

  return (
    <div
      ref={ref}
      className={className}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: prefersReducedMotion
          ? "translate3d(0,0,0)"
          : isVisible
            ? "translate3d(0,0,0) scale(1)"
            : "translate3d(0,28px,0) scale(0.985)",
        filter: prefersReducedMotion ? "none" : isVisible ? "blur(0px)" : "blur(10px)",
        transformOrigin: "50% 50%",
        willChange: "opacity, transform, filter",
        transition: `opacity .82s cubic-bezier(.22,1,.36,1) ${delay}s, transform .82s cubic-bezier(.22,1,.36,1) ${delay}s, filter .82s cubic-bezier(.22,1,.36,1) ${delay}s`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
