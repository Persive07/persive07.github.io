import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { HpBadge } from "@/components/hp-badge";
import { LogoImage } from "@/components/logo-image";
import { RotatingWords } from "@/components/rotating-words";
import { SectionHeader } from "@/components/section-header";
import PhotosSection from "@/components/section/photos-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";

const BLUR_FADE_DELAY = 0.04;

const CHIP_CLASS =
  "border bg-background border-border ring-2 ring-border/20 rounded-xl min-h-8 py-1 w-fit px-4 flex flex-wrap items-center gap-x-2 text-foreground text-sm font-medium";

// Tells search engines who this page is about (shown to Google, not to visitors).
const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: DATA.name,
  url: `${DATA.url}/`,
  image: `${DATA.url}${DATA.avatarUrl}`,
  description: DATA.summary,
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Indian Institute of Technology Guwahati",
    url: "https://www.iitg.ac.in",
  },
  knowsAbout: DATA.interests,
  sameAs: [
    ...Object.values(DATA.contact.social)
      .map((social) => social.url)
      .filter((url) => url.startsWith("http")),
    ...DATA.hobbies.flatMap((hobby) => (hobby.href ? [hobby.href] : [])),
  ],
};

/** A page section with the shared heading style. */
function Section({ id, children }: { id: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20">
      <div className="flex min-h-0 flex-col gap-y-8">
        <BlurFade inView delay={0.05}>
          <SectionHeader id={id} />
        </BlurFade>
        {children}
      </div>
    </section>
  );
}

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-24 relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(PERSON_JSON_LD).replace(/</g, "\\u003c"),
        }}
      />

      <section id="hero">
        <div className="mx-auto w-full max-w-2xl">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="font-serif text-4xl font-semibold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
                yOffset={8}
                text={`Hi, I'm ${DATA.firstName}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2}>
                <RotatingWords
                  prefix={DATA.rotatingPrefix}
                  words={DATA.interests}
                  className="md:text-lg lg:text-xl"
                />
              </BlurFade>
              <BlurFade delay={BLUR_FADE_DELAY * 3} className="mt-3">
                <HpBadge text={DATA.badge} note={DATA.badgeNote} />
              </BlurFade>
            </div>
            <BlurFade delay={BLUR_FADE_DELAY} className="order-1 md:order-2">
              <Avatar className="size-24 md:size-32 border rounded-full shadow-lg ring-4 ring-muted">
                <AvatarImage
                  alt={DATA.name}
                  src={DATA.avatarUrl}
                  className="object-cover"
                />
                <AvatarFallback className="text-2xl md:text-3xl font-semibold">
                  {DATA.initials}
                </AvatarFallback>
              </Avatar>
            </BlurFade>
          </div>
        </div>
      </section>

      <Section id="about">
        <BlurFade inView delay={0.1}>
          <div className="text-pretty text-[17px] leading-relaxed text-muted-foreground">
            <Markdown>{DATA.summary}</Markdown>
          </div>
        </BlurFade>
        <div className="flex flex-col gap-y-3">
          <BlurFade inView delay={0.15}>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
              Areas I&apos;m interested in
            </p>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.interests.map((interest, id) => (
              <BlurFade key={interest} inView delay={0.2 + id * 0.04}>
                <div className={CHIP_CLASS}>{interest}</div>
              </BlurFade>
            ))}
          </div>
        </div>
      </Section>

      <Section id="work">
        <BlurFade inView delay={0.1}>
          <WorkSection />
        </BlurFade>
      </Section>

      <Section id="education">
        <div className="flex flex-col gap-8">
          {DATA.education.map((education, index) => {
            const content = (
              <>
                <div className="flex items-center gap-x-3 flex-1 min-w-0">
                  <LogoImage
                    src={education.logoUrl}
                    alt={education.school}
                    fallback={education.logoText}
                    fill={education.logoFill}
                  />
                  <div className="flex-1 min-w-0 flex flex-col gap-1">
                    <div className="font-semibold leading-none flex items-center gap-2">
                      {education.school}
                      {education.href && (
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-muted-foreground opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200"
                          aria-hidden
                        />
                      )}
                    </div>
                    {education.lines.map((line) => (
                      <div
                        key={line}
                        className="font-sans text-sm text-muted-foreground"
                      >
                        {line}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex items-center gap-1 text-xs tabular-nums text-muted-foreground text-right flex-none">
                  <span>{education.dates}</span>
                </div>
              </>
            );

            return (
              <BlurFade
                key={education.id}
                inView
                delay={0.1 + index * 0.05}
              >
                {education.href ? (
                  <a
                    href={education.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-x-3 justify-between group"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex items-center gap-x-3 justify-between group">
                    {content}
                  </div>
                )}
              </BlurFade>
            );
          })}
        </div>
      </Section>

      <Section id="projects">
        <ProjectsSection />
      </Section>

      <Section id="hobbies">
        <div className="flex flex-wrap gap-2">
          {DATA.hobbies.map((hobby, id) => {
            const label = (
              <>
                <span>{hobby.name}</span>
                {hobby.detail && (
                  <span className="text-muted-foreground font-normal">
                    · {hobby.detail}
                  </span>
                )}
              </>
            );
            return (
              <BlurFade key={hobby.name} inView delay={0.1 + id * 0.04}>
                {hobby.href ? (
                  <a
                    href={hobby.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${CHIP_CLASS} hover:bg-muted transition-colors`}
                  >
                    {label}
                  </a>
                ) : (
                  <div className={CHIP_CLASS}>{label}</div>
                )}
              </BlurFade>
            );
          })}
        </div>
      </Section>

      <Section id="photos">
        <PhotosSection />
      </Section>
    </main>
  );
}
