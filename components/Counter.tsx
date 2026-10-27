"use client";

import { useRef } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

export default function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const obj = { n: 0 };
    ref.current!.textContent = "0";
    gsap.to(obj, {
      n: value,
      duration: 2,
      ease: "power2.out",
      onUpdate: () => {
        if (ref.current) ref.current.textContent = fmt(obj.n);
      },
      scrollTrigger: { trigger: ref.current, start: "top 90%", once: true },
    });
  });

  return <span ref={ref}>{fmt(value)}</span>;
}
