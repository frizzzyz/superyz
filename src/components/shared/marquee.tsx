"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Marquee yang berhenti total saat tidak terlihat.
 * Hemat CPU/GPU di halaman panjang, tanpa perubahan visual.
 */
export function Marquee({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        element.dataset.paused = entry.isIntersecting ? "false" : "true";
      },
      { rootMargin: "120px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
