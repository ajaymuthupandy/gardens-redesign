"use client";

import { useState } from "react";
import Image from "next/image";
import RevealText from "./RevealText";
import { retreatPanels } from "@/lib/content";

export default function Retreats() {
  // Desktop follows the pointer; phones tap a panel to open it.
  const [active, setActive] = useState(0);

  return (
    <section id="retreats" className="paper relative flex h-frame flex-col overflow-hidden bg-stone">
      <div className="px-site flex flex-wrap items-end justify-between gap-x-12 gap-y-5 pt-[var(--frame-pad)] pb-[clamp(20px,3.6svh,40px)]">
        <RevealText text="Host Your Own Retreat" className="t-display" />
        <div data-reveal className="flex flex-wrap items-center gap-x-8 gap-y-4">
          <p className="t-body max-w-[34ch]">Every retreat is tailored: length of stay, menu, spaces and rooms.</p>
          <a href="#plan" className="btn btn-ink">
            Plan Yours
          </a>
        </div>
      </div>

      {/* One band of unequal panels; the one in focus widens and tells its story. */}
      <ul className="relative flex min-h-0 flex-1 [clip-path:url(#clip-wave-top)] max-lg:flex-col">
        {retreatPanels.map((p, i) => {
          const on = active === i;
          return (
            <li
              key={p.title}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              style={{ flexGrow: on ? 6 : p.grow }}
              className="relative min-h-0 basis-0 cursor-pointer overflow-hidden bg-ink transition-[flex-grow] duration-700 ease-[var(--ease-calm)]"
            >
              <div data-wipe className="absolute inset-0">
                <Image
                  src={p.src}
                  alt={p.title}
                  fill
                  sizes="(min-width:1024px) 50vw, 100vw"
                  className={`object-cover transition-transform duration-[1.4s] ease-[var(--ease-calm)] ${
                    on ? "scale-105" : "scale-100"
                  }`}
                />
              </div>
              <div
                className={`absolute bottom-0 left-0 max-w-[30ch] bg-night/75 px-5 py-4 text-linen transition-[opacity,transform,visibility] duration-700 ease-[var(--ease-calm)] lg:bottom-6 lg:left-6 ${
                  on ? "visible translate-y-0 opacity-100" : "invisible translate-y-4 opacity-0"
                }`}
              >
                <p className="t-lead">{p.title}</p>
                <p className="t-small mt-1 text-cream max-lg:hidden">{p.line}</p>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
