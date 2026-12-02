"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

/**
 * "Prefix <word>" where the word cycles through `words`.
 *
 * - The slot is as wide as the longest word, so nothing around it moves.
 * - Each word blurs and slides in from below, then out the top.
 * - With "reduce motion" turned on, words simply fade.
 * - Screen readers hear the whole list once instead of every change.
 */
export function RotatingWords({
  prefix,
  words,
  interval = 2200,
  className,
}: {
  prefix: string;
  words: string[];
  interval?: number;
  className?: string;
}) {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (words.length < 2) return;
    const id = window.setInterval(
      () => setIndex((i) => (i + 1) % words.length),
      interval
    );
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  const word = words[index] ?? "";
  const listForScreenReaders = `${prefix} ${words.join(", ")}`;

  return (
    <p className={cn("text-muted-foreground", className)}>
      <span className="sr-only">{listForScreenReaders}</span>
      <span aria-hidden className="inline-flex flex-wrap items-baseline gap-x-[0.3em]">
        <span>{prefix}</span>
        {/* Invisible copies of every word reserve the width of the longest one. */}
        <span className="relative inline-grid overflow-hidden py-[0.1em] align-baseline">
          {words.map((w) => (
            <span
              key={w}
              className="invisible col-start-1 row-start-1 whitespace-nowrap font-semibold"
            >
              {w}
            </span>
          ))}
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={word}
              className="col-start-1 row-start-1 whitespace-nowrap font-semibold bg-linear-to-r from-emerald-600 via-teal-500 to-sky-600 bg-clip-text text-transparent dark:from-emerald-400 dark:via-teal-300 dark:to-sky-400"
              initial={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: "60%", filter: "blur(8px)" }
              }
              animate={{ opacity: 1, y: "0%", filter: "blur(0px)" }}
              exit={
                reduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: "-60%", filter: "blur(8px)" }
              }
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            >
              {word}
            </motion.span>
          </AnimatePresence>
        </span>
      </span>
    </p>
  );
}
