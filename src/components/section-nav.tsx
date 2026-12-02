"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ThemeToggle } from "@/components/theme-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";

const LINK_CLASS =
  "font-mono text-[12.8px] uppercase tracking-[0.04em] transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm";

/**
 * Full-width bar fixed to the top of the page.
 * - See-through at the top of the page; once you scroll it gets a tinted,
 *   blurred background and a thin line underneath.
 * - The section you are reading is shown in the accent colour.
 * - On narrow screens the links move into a menu behind a button.
 */
export function SectionNav() {
  const sections = DATA.sections;
  const [active, setActive] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const reduceMotion = useReducedMotion();

  // Scroll on the same page instead of following the link, so it works
  // even when the address has extra bits (like ?trk=... from LinkedIn).
  // From another page (e.g. the 404 page) the link goes to the home page.
  const goTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    setMenuOpen(false);
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    if (id === "top") {
      if (!document.getElementById("hero")) return;
      e.preventDefault();
      window.scrollTo({ top: 0, behavior });
      history.replaceState(null, "", window.location.pathname + window.location.search);
      return;
    }
    const target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior, block: "start" });
    history.replaceState(null, "", `#${id}`);
  };

  // Background on scroll + which section is being read (the last one whose
  // top has passed a line 35% of the way down the screen).
  useEffect(() => {
    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 8);
      if (elements.length === 0) return;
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

  // Opening a link like /#photos: jump to that section once the page is ready.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id || !sections.some((s) => s.id === id)) return;
    const timer = window.setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "auto", block: "start" });
    }, 50);
    return () => window.clearTimeout(timer);
  }, [sections]);

  // Close the phone menu on Esc or a tap outside it.
  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      const target = e.target as Node;
      if (
        !menuRef.current?.contains(target) &&
        !buttonRef.current?.contains(target)
      ) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("pointerdown", onPointer);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        solid
          ? "border-border bg-background/85 backdrop-blur-[16px]"
          : "border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-14 max-w-4xl items-center justify-between gap-4 px-6">
        <a
          href="/#top"
          onClick={(e) => goTo(e, "top")}
          className="shrink-0 whitespace-nowrap rounded-sm font-serif text-lg font-semibold tracking-tight text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
        >
          {DATA.name}
        </a>

        <div className="flex items-center gap-1">
          {/* Wider screens: links in a row */}
          <nav aria-label="Sections" className="hidden md:block">
            <ul className="mr-3 flex items-center gap-5">
              {sections.map((section) => {
                const isActive = active === section.id;
                return (
                  <li key={section.id}>
                    <a
                      href={`/#${section.id}`}
                      aria-current={isActive ? "location" : undefined}
                      onClick={(e) => goTo(e, section.id)}
                      className={cn(
                        LINK_CLASS,
                        "whitespace-nowrap",
                        isActive ? "text-primary" : "text-foreground"
                      )}
                    >
                      {section.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <ThemeToggle />

          {/* Narrow screens: menu button */}
          <button
            ref={buttonRef}
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="section-menu"
            onClick={() => setMenuOpen((open) => !open)}
            className="relative inline-flex size-8 items-center justify-center rounded-full text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring md:hidden"
          >
            <span aria-hidden className="relative block h-3 w-4">
              <span
                className={cn(
                  "absolute left-0 top-0 h-[1.5px] w-4 rounded bg-current transition-transform duration-300",
                  menuOpen && "translate-y-[5.25px] rotate-45"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[5.25px] h-[1.5px] w-4 rounded bg-current transition-opacity duration-200",
                  menuOpen && "opacity-0"
                )}
              />
              <span
                className={cn(
                  "absolute left-0 top-[10.5px] h-[1.5px] w-4 rounded bg-current transition-transform duration-300",
                  menuOpen && "-translate-y-[5.25px] -rotate-45"
                )}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Narrow screens: the menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            ref={menuRef}
            id="section-menu"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: "easeOut" }}
            className="border-t border-border md:hidden"
          >
            <nav aria-label="Sections menu" className="mx-auto max-w-4xl px-6 py-3">
              <ul className="flex flex-col">
                {sections.map((section) => {
                  const isActive = active === section.id;
                  return (
                    <li key={section.id}>
                      <a
                        href={`/#${section.id}`}
                        aria-current={isActive ? "location" : undefined}
                        onClick={(e) => goTo(e, section.id)}
                        className={cn(
                          LINK_CLASS,
                          "block py-2.5 text-sm",
                          isActive ? "text-primary" : "text-foreground"
                        )}
                      >
                        {section.label}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
