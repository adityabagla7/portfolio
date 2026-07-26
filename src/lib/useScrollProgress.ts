import { useEffect, useRef } from "react";

/**
 * Tracks page scroll as a ref (not state) so 3D/animation loops can read it
 * every frame without triggering React re-renders. Value is 0 at the top of
 * the page and 1 at the bottom, and moves smoothly in both directions --
 * scrolling back up simply drives everything back the way it came.
 */
export function useScrollProgressRef() {
  const progress = useRef(0);
  const rawY = useRef(0);

  useEffect(() => {
    function onScroll() {
      rawY.current = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      progress.current = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return { progress, rawY };
}
