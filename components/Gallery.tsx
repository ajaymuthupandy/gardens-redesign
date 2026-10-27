"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { getLenis } from "./SmoothScroll";
import RevealText from "./RevealText";
import { galleryImages, galleryModules, type GalleryImg } from "@/lib/content";

const indexOf = (img: GalleryImg) => galleryImages.findIndex((g) => g.src === img.src);

export default function Gallery() {
  const row = useRef<HTMLDivElement>(null);
  const drag = useRef({ down: false, x: 0, left: 0, moved: 0 });
  const [open, setOpen] = useState<number | null>(null);
  const [dragging, setDragging] = useState(false);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + galleryImages.length) % galleryImages.length)),
    [],
  );

  useEffect(() => {
    if (open === null) return;
    getLenis()?.stop();
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      document.documentElement.style.overflow = "";
    };
  }, [open, step]);

  // Mouse drag to scroll the row; touch uses native scrolling.
  const onPointerDown = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !row.current) return;
    drag.current = { down: true, x: e.clientX, left: row.current.scrollLeft, moved: 0 };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = drag.current;
    if (!d.down || !row.current) return;
    const dx = e.clientX - d.x;
    d.moved = Math.max(d.moved, Math.abs(dx));
    if (d.moved > 4) setDragging(true);
    row.current.scrollLeft = d.left - dx;
  };
  const endDrag = () => {
    drag.current.down = false;
    setTimeout(() => setDragging(false), 0);
  };
  const openImg = (img: GalleryImg) => {
    if (drag.current.moved > 4) return;
    setOpen(indexOf(img));
  };

  const scrollRow = (dir: number) => {
    const el = row.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.6, behavior: "smooth" });
  };

  // A render helper, not a component, so dragging never remounts the photographs.
  const thumb = (img: GalleryImg, sizes: string, className = "") => (
    <button
      key={img.src}
      type="button"
      onClick={() => openImg(img)}
      aria-label={`Open photo: ${img.alt}`}
      className={`group relative block overflow-hidden bg-stone ${className}`}
    >
      <Image
        src={img.src}
        alt={img.alt}
        fill
        draggable={false}
        sizes={sizes}
        className="object-cover transition-transform duration-[1.2s] ease-[var(--ease-calm)] group-hover:scale-105"
      />
    </button>
  );

  return (
    <section id="gallery" className="paper py-frame flex h-frame flex-col bg-linen">
      <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3 pr-[var(--margin)] pl-5 lg:pl-[6vw]">
        <RevealText text="Around the Gardens" className="t-display" />
        <div className="flex items-center gap-5">
          <p className="t-small text-muted">
            {galleryImages.length} photographs <span className="hidden sm:inline">· drag to explore</span>
          </p>
          <div className="hidden gap-2 sm:flex">
            {[-1, 1].map((d) => (
              <button
                key={d}
                type="button"
                onClick={() => scrollRow(d)}
                aria-label={d < 0 ? "Scroll photographs back" : "Scroll photographs on"}
                className="group grid size-12 place-items-center rounded-full bg-stone transition-colors duration-300 hover:bg-ink hover:text-linen"
              >
                <svg
                  viewBox="0 0 24 24"
                  className={`size-5 transition-transform duration-300 ${d < 0 ? "rotate-180 group-hover:-translate-x-0.5" : "group-hover:translate-x-0.5"}`}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M4 12h15M13 6l6 6-6 6" />
                </svg>
              </button>
            ))}
          </div>
        </div>
      </div>

      <div
        ref={row}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        data-cursor="Drag"
        className={`no-scrollbar mt-[clamp(20px,3.6svh,40px)] flex min-h-0 flex-1 snap-x snap-proximity gap-2 overflow-x-auto pl-5 lg:gap-3 lg:pl-[6vw] ${
          dragging ? "cursor-grabbing select-none [scroll-snap-type:none]" : "cursor-grab"
        }`}
      >
        {galleryModules.map((m, i) => {
          if (m.type === "tall")
            return (
              thumb(m.img, "(min-width:1024px) 26vw, 72vw", "aspect-[3/4] h-full shrink-0 snap-start [clip-path:url(#clip-arch)] max-lg:aspect-auto max-lg:w-[72vw]")
            );
          if (m.type === "wide")
            return (
              thumb(m.img, "(min-width:1024px) 55vw, 88vw", "aspect-[16/10] h-full shrink-0 snap-start max-lg:my-auto max-lg:h-[70%] max-lg:w-[88vw]")
            );
          return (
            <div key={i} className="flex h-full shrink-0 snap-start flex-col gap-2 max-lg:w-[64vw] lg:aspect-[2/3] lg:gap-3">
              {m.imgs.map((img) => thumb(img, "(min-width:1024px) 30vw, 64vw", "min-h-0 w-full flex-1"))}
            </div>
          );
        })}
        <div aria-hidden="true" className="w-[var(--margin)] shrink-0" />
      </div>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            className="fixed inset-0 z-[60] flex flex-col bg-night text-linen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setOpen(null)}
          >
            <div className="px-site t-small flex h-[var(--nav-h)] shrink-0 items-center justify-between">
              <span className="text-cream">
                {open + 1} of {galleryImages.length}
              </span>
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="btn btn-linen h-11"
              >
                Close
              </button>
            </div>
            <div className="relative min-h-0 flex-1" onClick={(e) => e.stopPropagation()}>
              <AnimatePresence initial={false} mode="popLayout">
                <motion.div
                  key={open}
                  className="absolute inset-0 px-[clamp(8px,6vw,96px)]"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.4}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -80) step(1);
                    else if (info.offset.x > 80) step(-1);
                  }}
                >
                  <div className="relative h-full w-full">
                    <Image
                      src={galleryImages[open].src}
                      alt={galleryImages[open].alt}
                      fill
                      sizes="100vw"
                      className="pointer-events-none object-contain"
                    />
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
            <div
              className="px-site t-small flex h-[var(--nav-h)] shrink-0 items-center justify-between gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <button type="button" onClick={() => step(-1)} className="link px-2 py-3 font-semibold">
                Previous
              </button>
              <span className="hidden text-cream sm:block">{galleryImages[open].alt}</span>
              <button type="button" onClick={() => step(1)} className="link px-2 py-3 font-semibold">
                Next
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
