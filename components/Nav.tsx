"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Logo from "./Logo";
import { getLenis } from "./SmoothScroll";
import { contact, navLinks } from "@/lib/content";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  // Over the hero the bar is the paper itself; it turns solid once the page moves.
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = [...navLinks.map((l) => l.href), "#plan"]
      .map((h) => document.querySelector<HTMLElement>(h))
      .filter(Boolean) as HTMLElement[];
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (open) {
      getLenis()?.stop();
      root.style.overflow = "hidden";
    } else {
      getLenis()?.start();
      root.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Release the scroll lock synchronously so the anchor scroll can run.
  const closeForNav = () => {
    getLenis()?.start();
    document.documentElement.style.overflow = "";
    setOpen(false);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 h-[var(--nav-h)] transition-colors duration-500 ${
          open ? "bg-night text-linen" : solid ? "bg-linen text-ink" : "bg-transparent text-ink"
        }`}
      >
        <nav
          aria-label="Primary"
          className="px-site grid h-full grid-cols-[auto_1fr_auto] items-center gap-6"
        >
          <a href="#top" aria-label="Seed Gardens, back to top" className="block">
            <Logo dark={!open} priority className="w-[150px] lg:w-[170px]" />
          </a>

          <ul className="t-small hidden items-center justify-center gap-[clamp(20px,2.6vw,44px)] lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={active === l.href ? "true" : undefined}
                  className="link py-2 font-semibold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center justify-end gap-3">
            <a href="#plan" className="btn btn-sage hidden h-11 sm:inline-flex">
              Plan a Retreat
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative grid size-11 place-items-center rounded-full transition-colors lg:hidden ${
                open ? "bg-linen/10" : "bg-stone"
              }`}
            >
              <span
                className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-500 ${
                  open ? "rotate-45" : "-translate-y-[4px]"
                }`}
              />
              <span
                className={`absolute h-[2px] w-5 rounded bg-current transition-transform duration-500 ${
                  open ? "-rotate-45" : "translate-y-[4px]"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-40 flex h-[100svh] flex-col bg-night pt-[var(--nav-h)] text-linen lg:hidden"
          >
            <ul className="px-site flex flex-1 flex-col justify-center gap-[clamp(4px,1.4svh,16px)]">
              {[...navLinks, { href: "#plan", label: "Plan a Retreat" }].map((l, i) => (
                <li key={l.href} className="overflow-hidden">
                  <motion.a
                    href={l.href}
                    onClick={closeForNav}
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "110%" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: [0.22, 1, 0.36, 1] }}
                    className={`block text-[clamp(30px,6svh,52px)] leading-[1.15] ${
                      l.href === "#plan" ? "text-sage" : ""
                    }`}
                  >
                    {l.label}
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
              className="px-site t-small flex flex-wrap items-end justify-between gap-4 bg-ink py-6"
            >
              <div>
                <a href={contact.phoneHref} className="block">
                  {contact.phone}
                </a>
                <a href={contact.emailHref} className="block text-cream">
                  {contact.email}
                </a>
              </div>
              <div className="flex gap-5">
                <a href={contact.instagram} target="_blank" rel="noreferrer">
                  Instagram
                </a>
                <a href={contact.facebook} target="_blank" rel="noreferrer">
                  Facebook
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
