"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function CardScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          entry.target.classList.toggle("is-scrolling", entry.isIntersecting);
        });
      },
      { rootMargin: "-35% 0px -35% 0px" },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="card-scroll">
      {children}
    </div>
  );
}
