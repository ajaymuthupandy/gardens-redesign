"use client";

import { useEffect } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

/** Buttons lean towards the pointer and give a little when pressed. */
export default function Magnetic() {
  useEffect(() => {
    if (!matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;

    const onMove = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      gsap.to(btn, {
        x: (e.clientX - (r.left + r.width / 2)) * 0.25,
        y: (e.clientY - (r.top + r.height / 2)) * 0.35,
        duration: 0.5,
        ease: "power3.out",
      });
    };
    const onOut = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (!btn || btn.contains(e.relatedTarget as Node)) return;
      gsap.to(btn, { x: 0, y: 0, scale: 1, duration: 0.8, ease: "elastic.out(1, 0.4)" });
    };
    const onDown = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (btn) gsap.to(btn, { scale: 0.95, duration: 0.15 });
    };
    const onUp = (e: PointerEvent) => {
      const btn = (e.target as HTMLElement).closest<HTMLElement>(".btn");
      if (btn) gsap.to(btn, { scale: 1, duration: 0.4, ease: "back.out(2)" });
    };

    document.addEventListener("pointermove", onMove);
    document.addEventListener("pointerout", onOut);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("pointerup", onUp);
    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerout", onOut);
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("pointerup", onUp);
    };
  }, []);

  return null;
}
