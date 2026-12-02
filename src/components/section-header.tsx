import { DATA } from "@/data/resume";

/**
 * The heading used by every section: a small pill label between two
 * fading lines, with the section title underneath.
 */
export function SectionHeader({ id }: { id: string }) {
  const section = DATA.sections.find((s) => s.id === id);
  if (!section) return null;

  return (
    <div className="flex flex-col items-center gap-y-4">
      <div className="flex w-full items-center" aria-hidden>
        <div className="h-px flex-1 bg-linear-to-r from-transparent from-5% via-border via-95% to-transparent" />
        <div className="z-10 rounded-xl border bg-primary px-4 py-1">
          <span className="text-sm font-medium text-background">
            {section.label}
          </span>
        </div>
        <div className="h-px flex-1 bg-linear-to-l from-transparent from-5% via-border via-95% to-transparent" />
      </div>
      <h2
        id={`${section.id}-title`}
        className="text-center text-3xl font-bold tracking-tighter text-balance sm:text-4xl"
      >
        {section.title}
      </h2>
    </div>
  );
}
