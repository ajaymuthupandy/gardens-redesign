"use client";

import { useState } from "react";
import Image from "next/image";
import Counter from "./Counter";
import { intro, stats } from "@/lib/content";

export default function Place() {
  // Hovering a photograph lets it take more of the wall.
  const [hover, setHover] = useState<number | null>(null);
  const [batur, shala, carving] = intro.photos;

  // A render helper, not a component, so hover state never remounts the photographs.
  const print = (p: (typeof intro.photos)[number], i: number) => (
    <figure
      key={p.src}
      onMouseEnter={() => setHover(i)}
      style={{ flexGrow: hover === i ? 1.9 : 1 }}
      className={`relative min-h-0 basis-0 overflow-hidden bg-stone transition-[flex-grow] duration-700 ease-[var(--ease-calm)] ${
        i === 0 ? "[clip-path:url(#clip-arch)]" : ""
      }`}
    >
      <div data-wipe className="absolute inset-0">
        <Image
          src={p.src}
          alt={p.alt}
          fill
          sizes="(min-width:1024px) 34vw, 60vw"
          className={`object-cover transition-transform duration-[1.4s] ease-[var(--ease-calm)] ${
            hover === i ? "scale-105" : ""
          }`}
        />
      </div>
      <figcaption
        className={`t-small absolute bottom-4 left-4 bg-night/70 px-3 py-2 font-semibold text-linen transition-opacity duration-500 ${
          hover === i || (hover === null && i === 0) ? "opacity-100" : "opacity-0"
        }`}
      >
        {p.caption}
      </figcaption>
    </figure>
  );

  return (
    <section
      id="place"
      aria-label="The place"
      className="paper px-site py-frame flex flex-col gap-10 overflow-hidden bg-linen lg:h-frame lg:grid-12 lg:gap-y-0"
    >
      <div className="relative flex flex-col justify-between gap-10 lg:col-span-5">
        <p data-reveal className="max-w-[20ch] text-[24px] leading-[1.25] lg:t-heading">
          {intro.statement}
        </p>

        <dl className="grid gap-y-[clamp(8px,1.6svh,16px)]">
          {stats.map((s) => (
            <div
              key={s.line}
              data-reveal
              className="grid grid-cols-[84px_1fr] items-baseline gap-x-5 lg:grid-cols-[clamp(96px,8.5vw,128px)_1fr]"
            >
              <dt className="t-heading text-right font-medium tabular-nums">
                <Counter value={s.value} />
              </dt>
              <dd className="t-body">{s.line}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Three prints share one wall: a tall view, and two stacked beside it */}
      <div
        className="flex h-[70svh] gap-[var(--gutter)] lg:col-span-7 lg:col-start-6 lg:h-auto"
        onMouseLeave={() => setHover(null)}
      >
        <div
          style={{ flexGrow: hover === 0 ? 1.7 : hover === null ? 1.25 : 0.9 }}
          className="flex basis-0 transition-[flex-grow] duration-700 ease-[var(--ease-calm)]"
        >
          {print(batur, 0)}
        </div>
        <div className="flex flex-1 basis-0 flex-col gap-[var(--gutter)]">
          {print(shala, 1)}
          {print(carving, 2)}
        </div>
      </div>
    </section>
  );
}
