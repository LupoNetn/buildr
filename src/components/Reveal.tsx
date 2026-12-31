"use client";

import { useEffect, useRef } from "react";

export default function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("in");
    const check = () => {
      const rect = el.getBoundingClientRect();
      // Show when any part is near the viewport, or if it was scrolled past
      // (fast scroll / anchor jump) so content can never stay invisible.
      if (rect.top < window.innerHeight * 0.94) {
        show();
        cleanup();
      }
    };
    const cleanup = () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };

    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return cleanup;
  }, []);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
