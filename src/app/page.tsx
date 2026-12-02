import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogoImage } from "@/components/logo-image";
import { RotatingWords } from "@/components/rotating-words";
import { SectionHeader } from "@/components/section-header";
import PhotosSection from "@/components/section/photos-section";
import ProjectsSection from "@/components/section/projects-section";
import WorkSection from "@/components/section/work-section";
import { DATA } from "@/data/resume";
import { NEW_TAB_LINKS } from "@/lib/markdown";
import { ArrowUpRight } from "lucide-react";
import Markdown from "react-markdown";
import { Fragment } from "react";

const BLUR_FADE_DELAY = 0.04;

// Tells search engines what this site is and who it is about (shown to
// Google, not to visitors): the site's name, the main photo for result
// thumbnails, and the person.
const PERSON = {
  "@type": "Person",
  "@id": `${DATA.url}/#person`,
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

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${DATA.url}/#website`,
      name: DATA.name,
      alternateName: ["persive07.github.io"],
      url: `${DATA.url}/`,
    },
    {
      "@type": "ProfilePage",
      "@id": `${DATA.url}/#page`,
      url: `${DATA.url}/`,
      name: DATA.name,
      isPartOf: { "@id": `${DATA.url}/#website` },
      primaryImageOfPage: `${DATA.url}${DATA.avatarUrl}`,
      mainEntity: PERSON,
    },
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
          __html: JSON.stringify(STRUCTURED_DATA).replace(/</g, "\\u003c"),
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
                <p className="flex items-center gap-3 text-base font-medium md:text-lg">
                  <span aria-hidden className="h-px w-6 bg-primary" />
                  <span className="shimmer-text">{DATA.badge}</span>
                </p>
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
            <Markdown components={NEW_TAB_LINKS}>{DATA.summary}</Markdown>
          </div>
        </BlurFade>
        <div className="flex flex-col gap-y-3">
          <BlurFade inView delay={0.15}>
            <p className="font-mono text-xs uppercase tracking-[0.1em] text-muted-foreground">
              Areas I&apos;m interested in
            </p>
          </BlurFade>
          <BlurFade inView delay={0.2} className="inline-list">
            <ul className="gap-y-1 font-serif text-xl font-medium leading-snug tracking-tight text-foreground sm:text-[22px]">
              {DATA.interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </BlurFade>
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
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold leading-tight">
                      {education.school}
                    </div>
                    <div className="mt-1.5">
                      {education.lines.map((line) => (
                        <div
                          key={line}
                          className="font-sans text-sm leading-5 text-muted-foreground"
                        >
                          {/* Keep "CGPA 9.28" together when the line wraps */}
                          {line.split(" · ").map((part, i) => (
                            <Fragment key={part}>
                              {i > 0 && " · "}
                              <span className={i > 0 ? "whitespace-nowrap" : undefined}>
                                {part}
                              </span>
                            </Fragment>
                          ))}
                        </div>
                      ))}
                    </div>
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
                <div className="flex items-center gap-x-3 justify-between">
                  {content}
                </div>
              </BlurFade>
            );
          })}
        </div>
      </Section>

      <Section id="projects">
        <ProjectsSection />
      </Section>

      <Section id="hobbies">
        <BlurFade inView delay={0.1} className="inline-list">
          {/* On phones, long hobbies wrap: tighter lines inside a hobby and
              more space between hobbies keep each one reading as one item. */}
          <ul className="gap-y-3 font-serif text-xl font-medium leading-tight tracking-tight text-foreground sm:gap-y-1 sm:text-[22px] sm:leading-snug">
            {DATA.hobbies.map((hobby) => (
              <li key={hobby.name}>
                {hobby.href ? (
                  <a
                    href={hobby.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-baseline gap-1 underline decoration-primary/50 decoration-1 underline-offset-[5px] transition-colors hover:text-primary hover:decoration-primary"
                  >
                    {hobby.name}
                    <ArrowUpRight
                      className="size-4 self-center text-primary transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                ) : (
                  hobby.name
                )}
                {hobby.detail && (
                  <span className="font-sans text-base font-normal text-muted-foreground">
                    {" "}
                    · {hobby.detail}
                  </span>
                )}
              </li>
            ))}
          </ul>
        </BlurFade>
      </Section>

      <Section id="photos">
        <PhotosSection />
      </Section>
    </main>
  );
}
