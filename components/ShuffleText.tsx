"use client";

import { useEffect, useRef } from "react";
import ShuffleTextLibrary from "shuffle-text";

type ShuffleTextProps = {
  children: string;
  className?: string;
  duration?: number;
};

export default function ShuffleText({
  children,
  className,
  duration = 600,
}: ShuffleTextProps) {
  const textRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = textRef.current;

    if (!element) {
      return;
    }

    const shuffle = new ShuffleTextLibrary(element);
    shuffle.duration = duration;
    shuffle.emptyCharacter = "·";

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (
          entry.isIntersecting &&
          !window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) {
          shuffle.start();
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      shuffle.stop();
      element.textContent = children;
      shuffle.dispose();
    };
  }, [children, duration]);

  return (
    <span
      className={`inline-grid max-w-full align-bottom ${className ?? ""}`}
      aria-label={children}
    >
      <span
        aria-hidden="true"
        className="invisible [grid-area:1/1]"
      >
        {children}
      </span>
      <span
        ref={textRef}
        aria-hidden="true"
        className="break-all [grid-area:1/1] [overflow-wrap:anywhere]"
      >
        {children}
      </span>
    </span>
  );
}
