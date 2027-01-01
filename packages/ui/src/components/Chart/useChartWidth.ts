"use client";

import { useEffect, useRef, useState } from "react";
import { MIN_WIDTH, WIDTH } from "./chartScale";

/** The width to lay a chart out at: its container's, between MIN_WIDTH and WIDTH, so text keeps its size on a phone. */
export function useChartWidth() {
  const ref = useRef<HTMLElement>(null);
  const [width, setWidth] = useState(WIDTH);
  useEffect(() => {
    const element = ref.current;
    if (!element || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(([entry]) => {
      const measured = entry?.contentRect.width ?? 0;
      if (measured > 0)
        setWidth(Math.round(Math.min(WIDTH, Math.max(MIN_WIDTH, measured))));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return [ref, width] as const;
}
