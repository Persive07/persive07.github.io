"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { ThemeToggle } from "@/components/theme-toggle";
import { DATA } from "@/data/resume";

/**
 * Floating navigation bar at the top of the page.
 * Links jump to each section; a highlight slides to whichever section
 * you are currently reading. On phones the links scroll sideways.
 */
export function SectionNav() {
  const sections = DATA.sections;
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Work out which section is being read: the last one whose top has
  // passed a line 35% of the way down the screen.
  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of elements) {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      }
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) current = elements[elements.length - 1].id;
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [sections]);

  // On phones, keep the highlighted link visible inside the bar.
  useEffect(() => {
    const list = listRef.current;
    if (!list || !active) return;
    const link = list.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!link) return;
    const left = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2;
    list.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [active]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-3 z-40 flex justify-center px-3">
      <nav
        aria-label="Sections"
        className="pointer-events-auto flex max-w-full items-center gap-1 rounded-full border bg-background/70 p-1 shadow-lg shadow-black/5 backdrop-blur-xl dark:shadow-black/40"
      >
        <a
          href="/#top"
          aria-label="Back to top"
          title="Back to top"
          className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary text-[11px] font-bold tracking-tight text-primary-foreground transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          {DATA.initials}
        </a>

        <div
          ref={listRef}
          className="no-scrollbar relative flex min-w-0 items-center gap-0.5 overflow-x-auto max-sm:[mask-image:linear-gradient(to_right,transparent,black_10px,black_calc(100%_-_10px),transparent)]"
        >
          {sections.map((section) => {
            const isActive = active === section.id;
            return (
              <a
                key={section.id}
                href={`/#${section.id}`}
                data-id={section.id}
                aria-current={isActive ? "location" : undefined}
                className={`relative isolate shrink-0 rounded-full px-2.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:px-3 sm:text-sm ${
                  isActive
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="section-nav-active"
                    className="absolute inset-0 -z-10 rounded-full bg-muted ring-1 ring-border"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
                  />
                )}
                {section.label}
              </a>
            );
          })}
        </div>

        <span className="mx-0.5 h-5 w-px shrink-0 bg-border" aria-hidden />
        <ThemeToggle />
      </nav>
    </header>
  );
}
