import { LogoImage } from "@/components/logo-image";
import { DATA } from "@/data/resume";

/*
 * Experience as a plain list: every role shows its one-to-two line
 * description at a glance, with nothing to click open.
 */
export default function WorkSection() {
  return (
    <ul className="grid gap-8">
      {DATA.work.map((work) => (
        <li key={work.id} className="flex gap-x-3">
          <LogoImage
            src={work.logoUrl}
            alt={work.org}
            fallback={work.logoText}
            fill={work.logoFill}
          />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-x-3">
              <div className="min-w-0">
                <div className="font-semibold leading-tight">{work.org}</div>
                <div className="mt-1 text-sm leading-snug text-muted-foreground">
                  {work.title}
                </div>
              </div>
              <div className="flex flex-none flex-col items-end gap-1 text-right text-xs tabular-nums text-muted-foreground">
                <span className="whitespace-nowrap">{work.dates}</span>
                {work.location && (
                  <span className="hidden whitespace-nowrap sm:inline">{work.location}</span>
                )}
              </div>
            </div>
            <p className="mt-2 text-pretty text-sm leading-relaxed text-muted-foreground">
              {work.description}
            </p>
          </div>
        </li>
      ))}
    </ul>
  );
}
