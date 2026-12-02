import { DATA } from "@/data/resume";

/**
 * The heading used by every section: a small uppercase label between two
 * fading lines, with the section title underneath in the heading font.
 */
export function SectionHeader({ id }: { id: string }) {
  const section = DATA.sections.find((s) => s.id === id);
  if (!section) return null;

  return (
    <div className="flex flex-col items-center gap-y-3">
      <div className="flex w-full items-center gap-4" aria-hidden>
        <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <span className="font-mono text-[12.5px] font-medium uppercase tracking-[0.13em] text-primary">
          {section.label}
        </span>
        <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <h2
        id={`${section.id}-title`}
        className="text-center font-serif text-3xl font-medium tracking-tight text-balance sm:text-4xl"
      >
        {section.title}
      </h2>
    </div>
  );
}
