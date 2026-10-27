"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { contact, focuses, roomInventory } from "@/lib/content";

const MAX_GUESTS = roomInventory.reduce((n, r) => n + r.count * r.beds, 0);

/** Fill rooms in order (suites, garden rooms, studios), one bed at a time. */
function allocate(guests: number) {
  let left = guests;
  return roomInventory.map((type) => ({
    ...type,
    rooms: Array.from({ length: type.count }, () => {
      const taken = Math.min(type.beds, Math.max(0, left));
      left -= taken;
      return taken;
    }),
  }));
}

function Stepper({
  value,
  min,
  max,
  onChange,
  label,
}: {
  value: number;
  min: number;
  max: number;
  onChange: (v: number) => void;
  label: string;
}) {
  return (
    <span className="mx-1 inline-flex items-center gap-1 rounded-full bg-linen px-1 align-middle text-ink">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label={`Fewer ${label}`}
        className="grid size-9 place-items-center rounded-full text-[20px] transition-colors hover:bg-cream disabled:opacity-40"
      >
        −
      </button>
      <output aria-live="polite" aria-label={label} className="min-w-[2ch] text-center tabular-nums">
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label={`More ${label}`}
        className="grid size-9 place-items-center rounded-full text-[20px] transition-colors hover:bg-cream disabled:opacity-40"
      >
        +
      </button>
    </span>
  );
}

export default function Planner() {
  const [guests, setGuests] = useState(18);
  const [nights, setNights] = useState(7);
  const [focus, setFocus] = useState(focuses[0].id);
  const [under, setUnder] = useState(focuses[0].id);
  const chooseFocus = (id: string) => {
    if (id === focus) return;
    setUnder(focus);
    setFocus(id);
  };

  const plan = useMemo(() => allocate(guests), [guests]);
  const roomsUsed = plan.reduce((n, t) => n + t.rooms.filter((b) => b > 0).length, 0);
  const chosen = focuses.find((f) => f.id === focus)!;
  const behind = focuses.find((f) => f.id === under)!;

  const body = [
    "Hello Seed Gardens,",
    "",
    "We would like to plan a retreat:",
    `Guests: ${guests}`,
    `Nights: ${nights}`,
    `Focus: ${chosen.label}`,
    `Rooms: ${plan
      .map((t) => `${t.rooms.filter((b) => b > 0).length} ${t.name}`)
      .filter((s) => !s.startsWith("0"))
      .join(", ")}`,
    "",
    "Preferred dates:",
  ].join("\n");
  const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
    `Retreat plan: ${guests} guests, ${nights} nights`,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <section id="plan" aria-label="Plan your retreat" className="relative flex flex-col overflow-hidden bg-sage text-night lg:h-frame lg:grid-12 lg:pr-[var(--margin)]">
      {/* The space that suits the chosen focus, running to the left edge */}
      <div className="relative aspect-[2/1] overflow-hidden bg-ink lg:col-span-4 lg:aspect-auto lg:[clip-path:url(#clip-wave-right)]">
        <Image src={behind.src} alt="" fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover" />
        <motion.div
          key={chosen.id}
          className="absolute inset-0"
          initial={focus === under ? false : { clipPath: "inset(0 0 0 100%)", scale: 1.1 }}
          animate={{ clipPath: "inset(0 0 0 0%)", scale: 1 }}
          transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        >
          <Image src={chosen.src} alt={chosen.alt} fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover" />
        </motion.div>
      </div>

      <div className="px-site py-frame lg:col-span-5 lg:col-start-5 lg:flex lg:flex-col lg:justify-center lg:pr-0">
        <div>
          <p className="text-[22px] leading-[1.7] lg:t-heading lg:leading-[1.6]">
            A retreat for
            <Stepper value={guests} min={1} max={MAX_GUESTS} onChange={setGuests} label="guests" />
            {guests === 1 ? "guest" : "guests"}, staying
            <Stepper value={nights} min={3} max={30} onChange={setNights} label="nights" />
            nights.
          </p>

          <div role="radiogroup" aria-label="Focus of the retreat" className="mt-6 flex flex-wrap gap-2">
            {focuses.map((f) => (
              <button
                key={f.id}
                type="button"
                role="radio"
                aria-checked={focus === f.id}
                onClick={() => chooseFocus(f.id)}
                className={`t-small h-10 rounded-full px-4 font-semibold transition-colors duration-300 ${
                  focus === f.id ? "bg-night text-linen" : "bg-linen/55 hover:bg-linen"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <p className="t-lead mt-6 max-w-[40ch]">
            Practise in {chosen.space}. Your group fills {roomsUsed} of 11 rooms.
          </p>
        </div>

        <div className="mt-[clamp(28px,6svh,64px)]">
          <a href={mailto} className="link-on t-heading inline-block decoration-night">
            Send this plan to our team
          </a>
          <p className="t-body mt-4 max-w-[46ch]">
            It opens an email with your plan filled in. Prefer to talk? Call{" "}
            <a href={contact.phoneHref} className="link font-semibold">
              {contact.phone}
            </a>
            .
          </p>
        </div>
      </div>

      {/* The villa's eleven rooms, filling bed by bed */}
      <div
        className="px-site relative pb-12 lg:col-span-3 lg:col-start-10 lg:flex lg:flex-col lg:justify-center lg:px-0 lg:py-[var(--frame-pad)]"
        aria-label={`${roomsUsed} of 11 rooms in use`}
      >
        {plan.map((type) => (
          <div key={type.name} className="mb-6 last:mb-0">
            <p className="t-small mb-2 font-semibold">
              {type.name}{" "}
              <span className="font-normal">
                · {type.count} × {type.beds} beds
              </span>
            </p>
            <div className="grid grid-cols-6 gap-2">
              {type.rooms.map((taken, r) => (
                <motion.div
                  key={r}
                  layout
                  className={`flex h-[clamp(44px,5.4svh,60px)] items-center justify-center gap-[6px] transition-colors duration-500 ${
                    taken > 0 ? "bg-linen" : "bg-sage-deep/30"
                  } ${type.count === 2 ? "col-span-3" : "col-span-2"}`}
                >
                  {Array.from({ length: type.beds }, (_, b) => (
                    <motion.span
                      key={b}
                      initial={false}
                      animate={{ scale: b < taken ? 1 : 0.55, opacity: b < taken ? 1 : 0.35 }}
                      transition={{ type: "spring", stiffness: 420, damping: 22 }}
                      className={`block size-3 rounded-full ${b < taken ? "bg-night" : "bg-night/60"}`}
                    />
                  ))}
                </motion.div>
              ))}
            </div>
          </div>
        ))}
        <p className="t-small mt-5">
          {guests} {guests === 1 ? "bed" : "beds"} of {MAX_GUESTS}, filled from the suites down.
        </p>
      </div>
    </section>
  );
}
