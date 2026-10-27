"use client";

import { useRef, type ElementType } from "react";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
};

/** Word-by-word masked rise, triggered once when the text scrolls into view. */
export default function RevealText({ text, as: Tag = "h2", className, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const words = ref.current!.querySelectorAll(".split-word");
      gsap.from(words, {
        yPercent: 110,
        duration: 1.1,
        ease: "expo.out",
        stagger: 0.06,
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 88%", once: true },
      });
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {text.split(" ").map((word, i) => (
        <span key={i} className="split-line" aria-hidden="true">
          <span className="split-word">{word}</span>
          {i < text.split(" ").length - 1 && " "}
        </span>
      ))}
    </Tag>
  );
}
