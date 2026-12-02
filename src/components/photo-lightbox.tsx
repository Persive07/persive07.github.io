/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Photo } from "@/data/resume";
import { cn } from "@/lib/utils";

const BUTTON_CLASS =
  "size-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70";

/**
 * Full-screen photo viewer.
 * Close: Esc, the X button, or a click outside the photo.
 * Navigate: arrow keys, the side buttons, or a swipe on touch screens.
 */
export function PhotoLightbox({
  photos,
  index,
  onClose,
  onIndexChange,
}: {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onIndexChange: (index: number) => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  // Render only in the browser (the viewer lives in a portal on <body>).
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const open = index !== null;
  const count = photos.length;

  const show = useCallback(
    (step: number) => {
      if (index === null) return;
      onIndexChange((index + step + count) % count);
    },
    [index, count, onIndexChange]
  );

  // Always call the latest handlers from the key listener below.
  const handlers = useRef({ show, onClose });
  useEffect(() => {
    handlers.current = { show, onClose };
  }, [show, onClose]);

  // Keyboard controls, scroll lock and focus: set up once each time it opens.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handlers.current.onClose();
      else if (e.key === "ArrowRight") handlers.current.show(1);
      else if (e.key === "ArrowLeft") handlers.current.show(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [open]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {open && index !== null && (
        <motion.div
          key="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const start = touchStartX.current;
            const end = e.changedTouches[0]?.clientX;
            touchStartX.current = null;
            if (start === null || end === undefined) return;
            const dx = end - start;
            if (Math.abs(dx) > 50) show(dx < 0 ? 1 : -1);
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={photos[index].src}
              src={photos[index].src}
              alt={photos[index].alt}
              className="max-h-[82vh] max-w-[92vw] select-none rounded-xl object-contain shadow-2xl"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              onClick={(e) => e.stopPropagation()}
              draggable={false}
            />
          </AnimatePresence>

          <button
            ref={closeRef}
            type="button"
            aria-label="Close photo viewer"
            className={cn(BUTTON_CLASS, "absolute right-4 top-4 inline-flex")}
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
          >
            <X className="size-5" aria-hidden />
          </button>

          {count > 1 && (
            <>
              <button
                type="button"
                aria-label="Previous photo"
                className={cn(BUTTON_CLASS, "absolute left-4 top-1/2 hidden -translate-y-1/2 sm:inline-flex")}
                onClick={(e) => {
                  e.stopPropagation();
                  show(-1);
                }}
              >
                <ChevronLeft className="size-5" aria-hidden />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                className={cn(BUTTON_CLASS, "absolute right-4 top-1/2 hidden -translate-y-1/2 sm:inline-flex")}
                onClick={(e) => {
                  e.stopPropagation();
                  show(1);
                }}
              >
                <ChevronRight className="size-5" aria-hidden />
              </button>

              {/* Phones: arrows and counter together at the bottom. */}
              <div
                className="absolute inset-x-0 bottom-6 flex items-center justify-center gap-4"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  aria-label="Previous photo"
                  className={cn(BUTTON_CLASS, "inline-flex sm:hidden")}
                  onClick={() => show(-1)}
                >
                  <ChevronLeft className="size-5" aria-hidden />
                </button>
                <span
                  className="min-w-14 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-center text-sm tabular-nums text-white/90 backdrop-blur-md"
                  aria-live="polite"
                >
                  {index + 1} / {count}
                </span>
                <button
                  type="button"
                  aria-label="Next photo"
                  className={cn(BUTTON_CLASS, "inline-flex sm:hidden")}
                  onClick={() => show(1)}
                >
                  <ChevronRight className="size-5" aria-hidden />
                </button>
              </div>
            </>
          )}
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
