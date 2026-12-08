"use client";

import { useEffect, useRef } from "react";
import type { Hobby } from "@/data/resume";

/*
 * Hobbies as plain words, all visible at once, centred, with a thin line
 * between neighbours (like the interests list). Each word does a small move
 * of its own on hover, or on tap on phones (see .hobby-words in globals.css).
 *
 * A line is drawn only between words on the same row: after layout, the
 * first word of every row is marked with data-row-start, which hides its
 * line. The lines appear only once that marking has run (data-ready).
 */
export function HobbyWords({ hobbies }: { hobbies: Hobby[] }) {
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!list) return;

    const markRows = () => {
      let prevTop: number | null = null;
      for (const item of Array.from(list.children) as HTMLElement[]) {
        const top = item.offsetTop;
        if (prevTop === null || top > prevTop + 2) {
          item.dataset.rowStart = "";
        } else {
          delete item.dataset.rowStart;
        }
        prevTop = top;
      }
      list.dataset.ready = "";
    };

    markRows();
    const observer = new ResizeObserver(markRows);
    observer.observe(list);
    document.fonts?.ready.then(markRows);
    return () => observer.disconnect();
  }, []);

  // Tap (or click) replays the word's move; it stops when the move ends.
  const play = (word: HTMLElement) => {
    word.removeAttribute("data-play");
    void word.offsetWidth; // restart the animation if it is already set
    word.setAttribute("data-play", "");
  };

  return (
    <ul
      ref={listRef}
      className="hobby-words font-serif text-[17px] font-medium tracking-tight text-foreground sm:text-lg"
    >
      {hobbies.map((hobby) => (
        <li key={hobby.name}>
          <span
            className="hobby-word"
            data-move={hobby.move}
            onClick={(e) => play(e.currentTarget)}
            onAnimationEnd={(e) => e.currentTarget.removeAttribute("data-play")}
          >
            {hobby.name}
          </span>
        </li>
      ))}
    </ul>
  );
}
