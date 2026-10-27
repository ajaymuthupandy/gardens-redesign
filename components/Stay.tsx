"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import RevealText from "./RevealText";
import { roomGroups } from "@/lib/content";

export default function Stay() {
  const [active, setActive] = useState(0);
  const [prev, setPrev] = useState(0);
  const [paused, setPaused] = useState(false);
  const show = (g: number) => {
    if (g === active) return;
    setPrev(active);
    setActive(g);
  };

  // The rooms take turns until a visitor picks one.
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => {
      setPrev(active);
      setActive((active + 1) % roomGroups.length);
    }, 4500);
    return () => clearTimeout(id);
  }, [active, paused]);

  return (
    <section
      id="stay"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="paper flex flex-col bg-linen pb-12 lg:h-frame lg:grid-12 lg:pr-[var(--margin)] lg:pb-0"
    >
      {/* Photograph for the room in focus, running to the left edge */}
      <div className="relative order-2 mt-8 aspect-[4/3] overflow-hidden bg-stone lg:order-none lg:col-span-5 lg:mt-0 lg:aspect-auto lg:[clip-path:url(#clip-wave-right)]">
        <Image src={roomGroups[prev].photo} alt="" fill sizes="(min-width:1024px) 42vw, 100vw" className="object-cover" />
        <motion.div
          key={active}
          className="absolute inset-0"
          initial={{ clipPath: "inset(0 100% 0 0)", scale: 1.08 }}
          animate={{ clipPath: "inset(0 0% 0 0)", scale: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image
            src={roomGroups[active].photo}
            alt={roomGroups[active].alt}
            fill
            sizes="(min-width:1024px) 42vw, 100vw"
            className="object-cover"
          />
        </motion.div>
        <p className="t-small absolute bottom-4 left-4 bg-night/70 px-3 py-2 font-semibold text-linen lg:left-[var(--margin)]">
          {roomGroups[active].alt}
        </p>
      </div>

      <div className="px-site relative order-1 flex flex-col justify-between pt-[var(--frame-pad)] lg:order-none lg:col-span-6 lg:col-start-7 lg:px-0 lg:py-[var(--frame-pad)]">
        <RevealText text="Eleven Rooms, Sleeping 28" className="t-display max-w-[13ch]" />

        <table className="t-body mt-8 w-full border-collapse max-lg:hidden">
          <caption className="sr-only">Rooms at Seed Gardens</caption>
          {roomGroups.map((g, gi) => (
            <tbody
              key={g.name}
              onMouseEnter={() => show(gi)}
              onFocus={() => show(gi)}
              onClick={() => show(gi)}
              tabIndex={0}
              className={`cursor-default outline-none transition-colors duration-300 ${
                active === gi ? "text-ink" : "text-muted"
              }`}
            >
              <tr data-reveal className="align-baseline">
                <th
                  scope="row"
                  className={`w-[38%] pr-6 text-left font-semibold ${gi > 0 ? "pt-[clamp(12px,2.4svh,26px)]" : ""}`}
                >
                  <span className="relative">
                    <span
                      aria-hidden="true"
                      className={`absolute top-1/2 -left-7 block size-[14px] -translate-y-1/2 rounded-full border-2 border-clay transition-[opacity,scale] duration-500 ${
                        active === gi ? "scale-100 opacity-100" : "scale-50 opacity-0"
                      }`}
                    />
                    {g.name}
                  </span>
                  <span className="t-small block font-normal">{g.rows.map((r) => r.value).join(" · ")}</span>
                </th>
                <td className={gi > 0 ? "pt-[clamp(12px,2.4svh,26px)]" : ""}>
                  <span className={`inline-block transition-transform duration-500 ${active === gi ? "translate-x-2" : ""}`}>
                    {g.rows.map((r) => r.detail).join(". ")}.
                  </span>
                </td>
              </tr>
            </tbody>
          ))}
        </table>
      </div>

      {/* Phone: each room type as a tap target under the photograph */}
      <ul className="px-site order-3 mt-6 grid gap-5 lg:hidden">
        {roomGroups.map((g, gi) => (
          <li key={g.name}>
            <button
              type="button"
              onClick={() => show(gi)}
              className={`t-body w-full text-left transition-colors ${active === gi ? "text-ink" : "text-muted"}`}
            >
              <span className="block font-semibold">
                {g.name} <span className="font-normal">· {g.rows[0].value}</span>
              </span>
              {g.rows.map((r) => r.detail).join(". ")}.
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}
