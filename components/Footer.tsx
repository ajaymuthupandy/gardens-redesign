"use client";

import { useRef } from "react";
import Image from "next/image";
import Logo from "./Logo";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import { contact, mapPin, navLinks } from "@/lib/content";

export default function Footer() {
  const root = useRef<HTMLElement>(null);
  const year = new Date().getFullYear();

  useGSAP(
    () => {
      if (prefersReducedMotion()) return;

      // The area map pans under the pointer, never past its own edges.
      const box = root.current!.querySelector<HTMLElement>("[data-map]")!;
      const map = box.querySelector<HTMLElement>("[data-map-img]")!;
      const pan = box.querySelector<HTMLElement>("[data-pan]")!;
      const x = gsap.quickTo(pan, "x", { duration: 1.4, ease: "power3.out" });
      const y = gsap.quickTo(pan, "y", { duration: 1.4, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        const b = box.getBoundingClientRect();
        const m = map.getBoundingClientRect();
        const nx = (e.clientX - b.left) / b.width - 0.5;
        const ny = (e.clientY - b.top) / b.height;
        const lo = b.width / 2 - (1 - mapPin.x) * m.width;
        const hi = mapPin.x * m.width - b.width / 2;
        x(gsap.utils.clamp(lo, hi, -nx * b.width * 0.5));
        y(-ny * (m.height - b.height));
      };
      const onLeave = () => {
        x(0);
        y(0);
      };
      box.addEventListener("pointermove", onMove);
      box.addEventListener("pointerleave", onLeave);
      return () => {
        box.removeEventListener("pointermove", onMove);
        box.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: root },
  );

  return (
    <footer id="contact" ref={root} className="flex min-h-frame flex-col bg-night text-linen lg:h-frame">
      <div className="grid min-h-0 flex-1 lg:grid-cols-2">
        {/* The villa on the area map, from Canggu down to Seminyak */}
        <a
          data-map
          data-cursor="Open map"
          href={contact.mapHref}
          target="_blank"
          rel="noreferrer"
          aria-label="Open Seed Gardens in Google Maps"
          className="relative block h-[22svh] overflow-hidden bg-cream lg:h-auto lg:[clip-path:url(#clip-wave-right)]"
        >
          <div data-pan className="absolute inset-0">
            <div
              data-map-img
              style={{ transform: `translateX(-${mapPin.x * 100}%)` }}
              className="absolute top-0 left-1/2 aspect-[2200/1030] h-[max(118%,75vw)] lg:h-[max(118%,37.5vw)]"
            >
              <Image
                src="/images/map-1.jpg"
                alt="Map of Canggu, Umalas and Seminyak with Seed Gardens marked"
                fill
                sizes="(min-width:1024px) 90vw, 160vw"
                className="object-cover"
              />
              <span
                className="absolute"
                style={{ left: `${mapPin.x * 100}%`, top: `${mapPin.y * 100}%` }}
                aria-hidden="true"
              >
                <span className="pin-ring absolute top-0 left-0 block size-16 rounded-full bg-sage-deep/45" />
                <span className="absolute top-0 left-0 block size-14 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-sage-deep" />
              </span>
            </div>
          </div>
          <span className="t-small absolute bottom-0 left-0 bg-night/80 px-5 py-4 font-semibold text-linen lg:bottom-6 lg:left-6">
            Jl. Bucu No.33, Kerobokan · Open in Maps
          </span>
        </a>

        <div className="px-site py-frame flex flex-col justify-between gap-8">
          <div className="relative">
            <Logo className="w-[170px] lg:w-[190px]" />
            <h2 className="t-display mt-[clamp(20px,4svh,44px)] max-w-[11ch]">Begin Your Retreat</h2>
          </div>

          <ul className="flex flex-col gap-1 text-[clamp(22px,2vw,30px)] leading-[1.3] text-sage">
            <li>
              <a href={contact.emailHref} className="link break-words">
                {contact.email}
              </a>
            </li>
            <li>
              <a href={contact.phoneHref} className="link">
                {contact.phone}
              </a>
            </li>
          </ul>

          <div className="t-small flex flex-col gap-3 lg:text-[15px]">
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
              {[...navLinks, { href: "#plan", label: "Plan a Retreat" }].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-cream">
              <li>
                <a href={contact.instagram} target="_blank" rel="noreferrer" className="link">
                  Instagram
                </a>
              </li>
              <li>
                <a href={contact.facebook} target="_blank" rel="noreferrer" className="link">
                  Facebook
                </a>
              </li>
              <li>{contact.address[1]}</li>
            </ul>
          </div>
        </div>
      </div>

      {/* A quiet ink band between the contact frame and the legal line */}
      <div aria-hidden="true" className="h-[clamp(48px,7svh,86px)] bg-ink" />

      <div className="px-site t-small flex items-center justify-between gap-4 py-4 text-cream">
        <p>
          © {year} Seed Gardens<span className="hidden sm:inline">, Kuta Utara, Bali</span>
        </p>
        <a href="#top" className="link font-semibold text-linen">
          Back to top
        </a>
      </div>
    </footer>
  );
}
