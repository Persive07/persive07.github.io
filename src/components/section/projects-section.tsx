/* eslint-disable @next/next/no-img-element */
import BlurFade from "@/components/magicui/blur-fade";
import { DATA, type Project } from "@/data/resume";
import { NEW_TAB_LINKS } from "@/lib/markdown";
import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

/*
 * Projects as alternating rows, magazine-style: the image sits on one side
 * and the text on the other, switching sides from one project to the next,
 * with a thin line between projects. On phones the image always sits above
 * the text.
 */

function Media({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title}`}
      className="block aspect-[5/3] w-full flex-none overflow-hidden rounded-xl border border-border md:w-1/2"
    >
      {project.cover ? (
        project.cover
      ) : project.image ? (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className={cn(
            "h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]",
            project.imagePosition === "top" ? "object-top" : "object-center"
          )}
        />
      ) : (
        <div className="h-full w-full bg-muted" />
      )}
    </a>
  );
}

function Row({ project, index }: { project: Project; index: number }) {
  // "Aug 2026 – Present · Bachelor Thesis" becomes the label
  // "AUG 2026 – PRESENT · BACHELOR THESIS"; each part stays whole, so the
  // label only wraps at a "·".
  const label = project.dates.split(" · ");

  return (
    <article
      className={cn(
        "flex flex-col gap-5 md:items-center md:gap-7",
        index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
      )}
    >
      <Media project={project} />
      <div className="min-w-0 flex-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-primary">
          {label.map((part, i) => (
            <span key={part} className="whitespace-nowrap">
              {i > 0 && " · "}
              {part}
            </span>
          ))}
        </p>
        <h3 className="mt-2 font-serif text-[22px] font-medium leading-tight tracking-tight text-foreground">
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-primary"
          >
            {project.title}
          </a>
        </h3>
        <div className="mt-2.5 text-pretty text-sm leading-relaxed text-muted-foreground">
          <Markdown components={NEW_TAB_LINKS}>{project.description}</Markdown>
        </div>
        {project.links.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
            {project.links.map((link) => (
              <a
                key={link.href + link.type}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-[13px] font-semibold text-primary"
              >
                {link.type}
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden
                />
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  return (
    // A thin line between projects.
    <div className="flex flex-col divide-y divide-border">
      {DATA.projects.map((project, index) => (
        <BlurFade
          key={project.title}
          delay={0.05 + index * 0.08}
          inView
          className="py-12 first:pt-0 last:pb-0"
        >
          <Row project={project} index={index} />
        </BlurFade>
      ))}
    </div>
  );
}
