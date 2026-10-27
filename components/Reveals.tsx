"use client";

import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";

/** Fades up every [data-reveal] element and uncovers every [data-wipe] photograph as it enters. */
export default function Reveals() {
  useGSAP(() => {
    if (prefersReducedMotion()) return;
    const items = gsap.utils.toArray<HTMLElement>("[data-reveal]");
    gsap.set(items, { autoAlpha: 0, y: 28 });
    ScrollTrigger.batch(items, {
      start: "top 92%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          stagger: 0.08,
          overwrite: true,
        }),
    });

    const wipes = gsap.utils.toArray<HTMLElement>("[data-wipe]");
    gsap.set(wipes, { clipPath: "inset(0% 0% 100% 0%)" });
    ScrollTrigger.batch(wipes, {
      start: "top 98%",
      once: true,
      onEnter: (batch) =>
        gsap.to(batch, {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.3,
          ease: "power4.inOut",
          stagger: 0.12,
        }),
    });
  });

  return null;
}
