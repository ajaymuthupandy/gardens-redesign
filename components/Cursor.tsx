"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** A sage bubble that follows the pointer over [data-cursor] targets and names the gesture. */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const el = ref.current!;
    const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
    const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
    let current = "";

    const onMove = (e: PointerEvent) => {
      x(e.clientX);
      y(e.clientY);
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor]");
      const next = target?.dataset.cursor ?? "";
      if (next === current) return;
      current = next;
      if (next) setLabel(next);
      gsap.to(el, { scale: next ? 1 : 0, duration: 0.45, ease: next ? "back.out(1.7)" : "power3.out" });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] -mt-11 -ml-11 grid size-22 scale-0 place-items-center rounded-full bg-sage text-[14px] font-semibold text-night"
    >
      {label}
    </div>
  );
}
