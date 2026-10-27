"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { getLenis } from "./SmoothScroll";
import { gsap, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { NAV_H, spaces } from "@/lib/content";

export default function Wellness() {
  const root = useRef<HTMLElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      trigger.current = ScrollTrigger.create({
        trigger: root.current,
        start: `top ${NAV_H}px`,
        end: "bottom bottom",
        onUpdate: (self) => {
          const i = Math.min(spaces.length - 1, Math.floor(self.progress * spaces.length));
          setActive((a) => (a === i ? a : i));
        },
      });
      if (prefersReducedMotion()) return;
      gsap.fromTo(
        "[data-scene]",
        { scale: 1.12 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom bottom", scrub: true },
        },
      );
    },
    { scope: root },
  );

  const goTo = (i: number) => {
    const st = trigger.current;
    if (!st) return setActive(i);
    const y = st.start + ((i + 0.5) / spaces.length) * (st.end - st.start);
    const lenis = getLenis();
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y, behavior: "smooth" });
  };

  const pair = spaces[active].pair;

  return (
    <section id="wellness" ref={root} className="relative h-[300svh] bg-night text-linen">
      <div className="sticky top-[var(--nav-h)] h-[calc(100svh-var(--nav-h))] overflow-hidden">
        <div data-scene className="absolute inset-0">
          <Image
            src="/images/wellness-2.jpg"
            alt="The open-air Yoga Shala standing in the gardens"
            fill
            sizes="100vw"
            className="object-cover object-[50%_60%]"
          />
        </div>
        {/* A flat neutral veil keeps the statements legible over the photograph. */}
        <div className="absolute inset-0 bg-night/45" />

        <ol className="px-site absolute inset-x-0 bottom-[6%] flex flex-col gap-1 lg:top-[7%] lg:bottom-auto lg:items-center lg:gap-[10px] lg:text-center">
          {spaces.map((s, i) => {
            const Tag = i === 0 ? "h2" : "span";
            return (
              <li key={s.line}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={active === i ? "step" : undefined}
                  className={`t-lead text-left transition-colors duration-500 lg:text-center ${
                    active === i ? "text-linen" : "text-linen/55 hover:text-cream"
                  }`}
                >
                  <Tag className={`inline ${i === 0 ? "font-semibold" : ""}`}>{s.line}</Tag>
                </button>
              </li>
            );
          })}
        </ol>

        <AnimatePresence>
          <motion.div
            key={`l-${active}`}
            className="absolute top-[22%] right-[var(--margin)] w-[44vw] lg:top-[40%] lg:right-auto lg:left-[9vw] lg:w-[clamp(160px,15vw,240px)]"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.4 } }}
          >
            <div className="relative aspect-[4/5] overflow-hidden bg-ink">
              <Image src={pair[0]} alt="" fill sizes="(min-width:1024px) 15vw, 44vw" className="object-cover" />
            </div>
          </motion.div>
          <motion.div
            key={`r-${active}`}
            className="absolute right-[9vw] top-[56%] hidden w-[clamp(180px,16vw,250px)] lg:block"
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0, transition: { duration: 0.8, delay: 0.08, ease: [0.22, 1, 0.36, 1] } }}
            exit={{ opacity: 0, y: -24, transition: { duration: 0.4 } }}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-ink">
              <Image src={pair[1]} alt="" fill sizes="16vw" className="object-cover" />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
