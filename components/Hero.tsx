"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { heroPrints } from "@/lib/content";
import LocalTime from "./LocalTime";
import Stone from "./Stone";

export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;
      const q = gsap.utils.selector(root);
      gsap.set(q("[data-draw]"), { strokeDasharray: 1, strokeDashoffset: 1 });

      const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
      tl.from(q("[data-title-word]"), { yPercent: 110, duration: 1.2, stagger: 0.06 }, 0)
        // Signature move: the arched print opens like a shutter.
        .fromTo(
          q("[data-shutter]"),
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.2, ease: "power4.inOut" },
          0.15,
        )
        .fromTo(q("[data-shutter-img]"), { scale: 1.14 }, { scale: 1, duration: 1.8 }, "<")
        .from(q("[data-in='stone']"), { autoAlpha: 0, scale: 0.94, duration: 1.4 }, 0.3)
        .from(q("[data-in='print']"), { autoAlpha: 0, y: 40, duration: 1.2 }, 0.4)
        .from(q("[data-in='sage']"), { autoAlpha: 0, x: 120, duration: 1.4 }, 0.5)
        .from(q("[data-in='pool']"), { autoAlpha: 0, x: 90, duration: 1.4 }, 0.55)
        .to(q("[data-draw]"), { strokeDashoffset: 0, duration: 2.2, ease: "power2.inOut", stagger: 0.025 }, 0.7)
        .from(q("[data-in='line']"), { scaleY: 0, transformOrigin: "top", duration: 1.2 }, 0.9)
        .from(q("[data-in='ring']"), { scale: 0.4, autoAlpha: 0, duration: 0.8, ease: "back.out(2)" }, 1.2)
        .from(q("[data-in='copy'] > *, [data-in='time'], [data-in='cap']"), { y: 22, autoAlpha: 0, duration: 1, stagger: 0.07 }, 0.9);


      // Leaving the page, the pool drifts slowly.
      gsap.to(q("[data-drift]"), {
        yPercent: 8,
        scale: 1.08,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
      });

      // Each layer hangs at its own depth and sways with the pointer.
      if (!matchMedia("(pointer: fine)").matches) return;
      const layers = q("[data-depth]").map((el) => ({
        d: Number(el.dataset.depth),
        x: gsap.quickTo(el, "x", { duration: 1.3, ease: "power3.out" }),
        y: gsap.quickTo(el, "y", { duration: 1.3, ease: "power3.out" }),
      }));
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / innerWidth - 0.5;
        const ny = e.clientY / innerHeight - 0.5;
        layers.forEach((l) => {
          l.x(nx * l.d * 36);
          l.y(ny * l.d * 24);
        });
      };
      const el = root.current!;
      el.addEventListener("pointermove", onMove);
      return () => el.removeEventListener("pointermove", onMove);
    },
    { scope: root },
  );

  return (
    <section
      id="top"
      ref={root}
      className="paper relative flex h-[100svh] min-h-[640px] flex-col overflow-hidden bg-linen pt-[calc(var(--nav-h)+20px)] lg:pt-[calc(var(--nav-h)+1.5svh)]"
    >
      <h1
        aria-label="A Wellness Villa in Bali"
        className="px-site relative z-10 text-center text-[10.4vw] leading-[0.98] tracking-[-0.03em] lg:text-[min(7vw,12.5svh)] lg:whitespace-nowrap"
      >
        {["A", "Wellness", "Villa", "in", "Bali"].map((w, i) => (
          <span key={i} aria-hidden="true" className="split-line mr-[0.22em] last:mr-0">
            <span data-title-word className="split-word">
              {w}
            </span>
          </span>
        ))}
      </h1>

      {/* The stage: every layer is placed as a share of it, so the composition holds at any size */}
      <div className="relative mt-4 min-h-0 flex-1 lg:mt-[2svh]">
        {/* Plaster behind the leaf print */}
        <div data-depth="0.25" className="absolute top-0 left-[56%] z-[1] h-[34%] w-[44%] lg:top-[5%] lg:left-0 lg:h-[54%] lg:w-[31%]">
          <div data-in="stone" className="h-full w-full">
            <Stone id="hero-stone" />
          </div>
        </div>

        {/* Leaf print */}
        <div data-depth="0.6" className="absolute top-[3%] left-[64%] z-[2] h-[27%] w-[31%] lg:top-[1.6%] lg:left-[6.9%] lg:h-[43%] lg:w-[14.7%]">
          <div data-in="print" className="relative h-full w-full overflow-hidden bg-stone">
            <Image
              src={heroPrints.small.src}
              alt={heroPrints.small.alt}
              fill
              priority
              sizes="(min-width:1024px) 15vw, 25vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* A cream wave rises over the foot of the leaf print */}
        <div className="absolute top-[46%] left-0 z-[3] hidden h-[54%] w-[30.5%] lg:block">
          <div className="paper absolute inset-0 bg-linen [clip-path:url(#clip-wave-cream)]" />
          <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
            <path
              d="M0,16 C20,8 45,4 65,6 C80,7 92,3 100,0"
              fill="none"
              stroke="var(--color-clay)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
              pathLength={1}
              data-draw
            />
          </svg>
        </div>

        {/* The arched print: the largest thing on screen */}
        <figure
          data-depth="0.4"
          className="absolute top-0 left-[5%] z-[4] h-[64%] w-[54%] lg:top-[0.6%] lg:left-[29.6%] lg:h-[87.6%] lg:w-[30.8%]"
        >
          <div className="relative h-full w-full [clip-path:url(#clip-arch)]">
            <div data-shutter className="absolute inset-0 overflow-hidden bg-stone">
              <div data-shutter-img className="absolute inset-0">
                <Image
                  src={heroPrints.tall.src}
                  alt={heroPrints.tall.alt}
                  fill
                  priority
                  sizes="(min-width:1024px) 31vw, 60vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </figure>
        <p
          data-in="cap"
          className="caption-rule t-small absolute top-[91.4%] left-[30.1%] z-[6] hidden text-muted lg:flex"
        >
          {heroPrints.tall.caption}
        </p>

        {/* The villa's clock on a drawn line */}
        <div className="absolute top-0 left-[68.8%] z-[6] hidden h-[21%] lg:block">
          <span data-in="line" className="absolute top-0 left-0 block h-full w-px bg-clay/70" />
          <span
            data-in="ring"
            className="absolute top-[38%] left-0 block size-[18px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-clay bg-linen"
          />
        </div>
        <div data-in="time" className="absolute top-[4.6%] left-[71.8%] z-[6] hidden lg:block">
          <LocalTime />
        </div>

        {/* A sage wave behind the pool */}
        <div data-depth="0.35" className="absolute top-[30%] left-[58%] z-[3] h-[18%] w-[42%] lg:top-[8%] lg:left-[64%] lg:h-[40%] lg:w-[36%]">
          <svg data-in="sage" aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="block h-full w-full">
            <path d="M0,100 C30,82 50,46 74,26 C85,16 93,6 100,0 L100,100 Z" fill="var(--color-sage)" opacity="0.75" />
          </svg>
        </div>

        {/* The pool, cut like a pebble and running off the right edge */}
        <figure
          data-depth="0.7"
          className="absolute top-[34%] left-[50%] z-[5] h-[32%] w-[50%] lg:top-[21.8%] lg:left-[53.2%] lg:h-[78.2%] lg:w-[46.8%]"
        >
          <div data-in="pool" className="relative h-full w-full overflow-hidden bg-stone [clip-path:url(#clip-blob)]">
            <div data-drift className="absolute inset-0">
              <Image
                src={heroPrints.wide.src}
                alt={heroPrints.wide.alt}
                fill
                priority
                sizes="(min-width:1024px) 47vw, 70vw"
                className="object-cover"
              />
            </div>
          </div>
        </figure>
        <p
          data-in="cap"
          className="caption-rule t-small absolute top-[92.2%] left-[69.6%] z-[6] hidden text-muted lg:flex"
        >
          {heroPrints.wide.caption}
        </p>

        {/* The promise and the two ways in */}
        <div
          data-in="copy"
          className="absolute inset-x-[var(--margin)] bottom-[4%] z-[6] lg:right-auto lg:bottom-[7%] lg:left-[5%] lg:w-[max(22.5%,320px)]"
        >
          <p className="t-body max-w-[34ch]">
            Host your retreat among the rice paddies of Kerobokan: eleven rooms for up to 28 guests.
          </p>
          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-6">
            <a href="#plan" className="btn btn-sage">
              Plan a Retreat
            </a>
            <a
              href="#stay"
              className="t-small font-semibold underline decoration-ink/40 decoration-1 underline-offset-[10px] transition-colors hover:decoration-ink"
            >
              See the rooms
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
