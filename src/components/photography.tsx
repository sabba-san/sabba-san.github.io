"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import Image from "next/image";
import { hobbyPhotos } from "@/lib/photos";
import { easeOutExpo } from "@/lib/motion";

function PhotoCard({
  photo,
  onClick,
}: {
  photo: (typeof hobbyPhotos)[number];
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Open photo: ${photo.alt}`}
      className="masonry-item group block w-full overflow-hidden rounded-xl bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <div className={`relative w-full ${photo.aspect}`}>
        <Image
          src={photo.src}
          alt=""
          fill
          className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
          sizes="(max-width: 1024px) 50vw, 33vw"
        />
      </div>
    </button>
  );
}

function Lightbox({
  index,
  onClose,
  onPrev,
  onNext,
}: {
  index: number;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}) {
  const reduce = useReducedMotion();
  const photo = hobbyPhotos[index];

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, onPrev, onNext]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <motion.div
      initial={reduce ? false : { opacity: 0 }}
      animate={reduce ? false : { opacity: 1 }}
      exit={undefined}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${hobbyPhotos.length}: ${photo.alt}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 sm:p-8"
      onClick={onClose}
    >
      <div className="flex items-center justify-center w-full max-w-5xl max-h-[85vh]">
        <motion.div
          key={index}
          initial={reduce ? false : { scale: 0.97, opacity: 0 }}
          animate={reduce ? false : { scale: 1, opacity: 1, transition: { duration: 0.4, ease: easeOutExpo } }}
          exit={undefined}
          className="relative w-full h-full flex items-center justify-center"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative w-full max-h-[85vh] aspect-[4/3] rounded-xl overflow-hidden shadow-2xl">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              className="object-contain"
              sizes="90vw"
              priority
            />
          </div>
        </motion.div>


      </div>

      <button
        type="button"
        autoFocus
        aria-label="Close photo"
        onClick={onClose}
        className="absolute top-5 right-5 w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/20 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M18 6L6 18" />
          <path d="M6 6l12 12" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Previous photo"
        onClick={(e) => { e.stopPropagation(); onPrev(); }}
        className="absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        aria-label="Next photo"
        onClick={(e) => { e.stopPropagation(); onNext(); }}
        className="absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M9 18l6-6-6-6" />
        </svg>
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden sm:block" onClick={(e) => e.stopPropagation()}>
        <span className="text-xs text-white/60 tabular-nums">
          {index + 1} / {hobbyPhotos.length}
        </span>
      </div>
    </motion.div>
  );
}

const PREVIEW_COUNT = 6;

export default function Photography() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const close = useCallback(() => setSelected(null), []);
  const prev = useCallback(
    () => setSelected((s) => (s! > 0 ? s! - 1 : hobbyPhotos.length - 1)),
    []
  );
  const next = useCallback(
    () => setSelected((s) => (s! < hobbyPhotos.length - 1 ? s! + 1 : 0)),
    []
  );

  return (
    <section id="photography" className="px-6 py-24 md:py-32 scroll-mt-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-3 mb-14 md:mb-20">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em]">
            Documentary frames
          </h2>
          <a
            href="https://www.instagram.com/photosbysabba/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-muted underline decoration-border decoration-1 underline-offset-[6px] transition-colors duration-300 hover:text-accent hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent rounded"
          >
            More on Instagram @photosbysabba
          </a>
        </div>

        <div id="photo-grid" className="masonry">
          {(showAll ? hobbyPhotos : hobbyPhotos.slice(0, PREVIEW_COUNT)).map((photo, i) => (
            <PhotoCard
              key={photo.src}
              photo={photo}
              onClick={() => setSelected(i)}
            />
          ))}
        </div>

        {hobbyPhotos.length > PREVIEW_COUNT && (
          <button
            type="button"
            onClick={() => setShowAll((v) => !v)}
            aria-expanded={showAll}
            aria-controls="photo-grid"
            className="mt-10 px-5 py-2.5 rounded-full border border-border text-sm font-medium transition-colors duration-300 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            {showAll ? "Show fewer photos" : `Show all ${hobbyPhotos.length} photos`}
          </button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {selected !== null && (
          <Lightbox
            index={selected}
            onClose={close}
            onPrev={prev}
            onNext={next}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
