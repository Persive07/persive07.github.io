import type { Hobby } from "@/data/resume";

/*
 * Hobbies as a slow, endless strip that scrolls sideways, with a teal dot
 * between items and faded edges. The list is drawn twice so the loop is
 * seamless; the copy is hidden from screen readers. Hovering pauses it, and
 * with reduced motion it becomes a still, centred list (see .marquee in
 * globals.css).
 */
function Items({ hobbies, copy = false }: { hobbies: Hobby[]; copy?: boolean }) {
  return (
    <>
      {hobbies.map((hobby) => (
        <li key={hobby.name} className="flex items-center gap-6">
          {/* The hidden copy shows plain text, so links are reachable only once. */}
          {hobby.href && !copy ? (
            <a
              href={hobby.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-primary/50 decoration-1 underline-offset-[5px] transition-colors hover:text-primary"
            >
              {hobby.name}
            </a>
          ) : (
            <span>{hobby.name}</span>
          )}
          <span aria-hidden className="size-1.5 rounded-full bg-primary" />
        </li>
      ))}
    </>
  );
}

export function HobbyMarquee({ hobbies }: { hobbies: Hobby[] }) {
  return (
    <div className="marquee font-serif text-lg font-medium tracking-tight text-foreground sm:text-xl">
      <div className="marquee-track">
        <ul className="marquee-group">
          <Items hobbies={hobbies} />
        </ul>
        <ul className="marquee-group" aria-hidden>
          <Items hobbies={hobbies} copy />
        </ul>
      </div>
    </div>
  );
}
