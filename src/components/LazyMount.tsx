"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

interface LazyMountProps {
  children: ReactNode;
  /** How far before the viewport to start mounting, e.g. "400px". */
  rootMargin?: string;
  /** Height reserved before the children mount, to limit layout shift. */
  minHeight?: number | string;
}

/**
 * Renders children only once the placeholder scrolls near the viewport.
 * Used for heavy below-the-fold widgets (e.g. the Mapbox coverage map) so their
 * JavaScript isn't downloaded and parsed during the initial mobile page load.
 */
export default function LazyMount({ children, rootMargin = "400px", minHeight = 600 }: LazyMountProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible || !ref.current) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin }
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [visible, rootMargin]);

  if (visible) return <>{children}</>;
  return <div ref={ref} style={{ minHeight }} aria-hidden="true" />;
}
