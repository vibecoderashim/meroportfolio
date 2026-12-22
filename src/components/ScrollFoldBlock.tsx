import { useEffect, useRef, useState, type ReactNode } from "react";

interface ScrollFoldBlockProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Bidirectional 3D fold/unfold reveal on scroll (works scrolling BOTH down and up).
 * - Observes the static outer `.fold-stage` container so transforms never cause edge flicker.
 * - Renders fully visible in SSR HTML (zero SEO/CLS penalty).
 * - Uses GPU-only transform + opacity transitions.
 */
export default function ScrollFoldBlock({
  children,
  className = "",
  delayMs = 0,
}: ScrollFoldBlockProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [foldState, setFoldState] = useState<"visible" | "folded-bottom" | "folded-top">("visible");

  useEffect(() => {
    const el = stageRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const updateFromRect = (rect: DOMRect) => {
      const vh = window.innerHeight || 800;
      if (rect.top > vh * 0.94) {
        setFoldState("folded-bottom");
      } else if (rect.bottom < vh * 0.06) {
        setFoldState("folded-top");
      } else {
        setFoldState("visible");
      }
    };

    // Set initial fold state for off-screen blocks cleanly after hydration
    updateFromRect(el.getBoundingClientRect());

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setFoldState("visible");
          } else {
            const { top, bottom } = entry.boundingClientRect;
            if (top >= window.innerHeight * 0.5) {
              setFoldState("folded-bottom");
            } else if (bottom <= window.innerHeight * 0.5) {
              setFoldState("folded-top");
            }
          }
        }
      },
      {
        threshold: 0.02,
        rootMargin: "-6% 0px -6% 0px",
      },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={stageRef} className={`fold-stage ${className}`}>
      <div
        data-fold={foldState}
        style={delayMs ? { transitionDelay: `${delayMs}ms` } : undefined}
        className="fold-panel"
      >
        {children}
      </div>
    </div>
  );
}
