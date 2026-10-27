"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import RevealText from "./RevealText";
import { contact, food } from "@/lib/content";

export default function Food() {
  const [pick, setPick] = useState(0);
  const [under, setUnder] = useState(0);
  const moment = food.moments[pick];
  const choose = (i: number) => {
    if (i === pick) return;
    setUnder(pick);
    setPick(i);
  };

  return (
    <section
      id="food"
      className="paper px-site py-frame relative flex flex-col gap-8 overflow-hidden bg-cream lg:h-frame lg:grid-12 lg:gap-y-0"
    >
      {/* The plate for the chosen moment of the day */}
      <div className="relative order-2 aspect-[16/10] overflow-hidden bg-stone lg:order-none lg:col-span-6 lg:aspect-auto lg:[clip-path:url(#clip-arch)]">
        <Image
          src={food.moments[under].src}
          alt=""
          fill
          sizes="(min-width:1024px) 40vw, 90vw"
          className="object-cover"
        />
        <motion.div
          key={moment.id}
          className="absolute inset-0"
          initial={pick === under ? false : { clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <motion.div
            className="absolute inset-0"
            initial={pick === under ? false : { scale: 1.15 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={moment.src}
              alt={moment.alt}
              fill
              sizes="(min-width:1024px) 40vw, 90vw"
              className="object-cover"
            />
          </motion.div>
        </motion.div>
      </div>

      <div className="order-1 flex min-h-0 flex-col lg:order-none lg:col-span-6 lg:col-start-7">
        <RevealText text="Farm to Table" className="t-display" />
        <p data-reveal className="t-lead mt-5 max-w-[42ch]">
          {food.line}
        </p>

        <div
          data-reveal
          role="tablist"
          aria-label="Moments of the day"
          className="mt-6 flex flex-wrap gap-2"
        >
          {food.moments.map((m, i) => (
            <button
              key={m.id}
              type="button"
              role="tab"
              aria-selected={pick === i}
              onClick={() => choose(i)}
              onMouseEnter={() => choose(i)}
              className={`t-small h-10 rounded-full px-4 font-semibold transition-colors duration-300 ${
                pick === i ? "bg-ink text-linen" : "bg-linen hover:bg-stone"
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>

        <div
          data-reveal
          className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={moment.id}
              className="t-body"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
            >
              {moment.line}
            </motion.p>
          </AnimatePresence>
          <a
            href={contact.menuHref}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ink"
          >
            See the Menu
          </a>
        </div>

        {/* Two more moments at the table, unequal */}
        <div className="mt-8 hidden min-h-0 flex-1 gap-[var(--gutter)] lg:flex">
          {food.pair.map((p, i) => (
            <div
              key={p.src}
              className={`relative overflow-hidden bg-stone ${i === 0 ? "flex-[3]" : "flex-[2]"}`}
            >
              <div data-wipe className="group absolute inset-0">
                <Image
                  src={p.src}
                  alt={p.alt}
                  fill
                  sizes="(min-width:1024px) 28vw, 1px"
                  className="object-cover transition-transform duration-[1.4s] ease-[var(--ease-calm)] group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
