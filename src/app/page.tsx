import BlurFade from "@/components/magicui/blur-fade";
import BlurFadeText from "@/components/magicui/blur-fade-text";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { LogoImage } from "@/components/logo-image";
import { DATA } from "@/data/resume";
import Markdown from "react-markdown";
import ProjectsSection from "@/components/section/projects-section";
import PhotosSection from "@/components/section/photos-section";
import WorkSection from "@/components/section/work-section";
import { ArrowUpRight, FileTextIcon } from "lucide-react";

const BLUR_FADE_DELAY = 0.04;

const CHIP_CLASS =
  "border bg-background border-border ring-2 ring-border/20 rounded-xl min-h-8 py-1 w-fit px-4 flex flex-wrap items-center gap-x-2 text-foreground text-sm font-medium";

export default function Page() {
  return (
    <main className="min-h-dvh flex flex-col gap-14 relative">
      <section id="hero">
        <div className="mx-auto w-full max-w-2xl space-y-8">
          <div className="gap-2 gap-y-6 flex flex-col md:flex-row justify-between">
            <div className="gap-2 flex flex-col order-2 md:order-1">
              <BlurFadeText
                delay={BLUR_FADE_DELAY}
                className="text-3xl font-semibold tracking-tighter sm:text-4xl lg:text-5xl"
                yOffset={8}
                text={`Hi, I'm ${DATA.firstName}`}
              />
              <BlurFadeText
                className="text-muted-foreground max-w-[600px] md:text-lg lg:text-xl"
                delay={BLUR_FADE_DELAY}
                text={DATA.description}
              />
              <BlurFade delay={BLUR_FADE_DELAY * 2} className="mt-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="group inline-flex w-fit items-center gap-2 rounded-full border bg-background px-3 py-1 text-xs font-medium text-foreground shadow-sm ring-2 ring-border/20 transition-colors hover:bg-muted">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                    </span>
                    {DATA.badge}
                  </span>
                  <a
                    href={DATA.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-fit items-center gap-1.5 rounded-full border bg-primary px-3 py-1 text-xs font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  >
                    <FileTextIcon className="size-3.5" aria-hidden />
                    Resume
                  </a>
                </div>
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

      <section id="about">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 3}>
            <h2 className="text-xl font-bold">About</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 4}>
            <div className="prose max-w-full text-pretty font-sans leading-relaxed text-muted-foreground dark:prose-invert">
              <Markdown>{DATA.summary}</Markdown>
            </div>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 5}>
            <p className="text-sm font-medium text-foreground">
              Areas I&apos;m interested in
            </p>
          </BlurFade>
          <div className="flex flex-wrap gap-2">
            {DATA.interests.map((interest, id) => (
              <BlurFade
                key={interest}
                delay={BLUR_FADE_DELAY * 6 + id * 0.05}
              >
                <div className={CHIP_CLASS}>{interest}</div>
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      <section id="work">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 7}>
            <h2 className="text-xl font-bold">Experience</h2>
          </BlurFade>
          <BlurFade delay={BLUR_FADE_DELAY * 8}>
            <WorkSection />
          </BlurFade>
        </div>
      </section>

      <section id="education">
        <div className="flex min-h-0 flex-col gap-y-6">
          <BlurFade delay={BLUR_FADE_DELAY * 9}>
            <h2 className="text-xl font-bold">Academics</h2>
          </BlurFade>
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
                  delay={BLUR_FADE_DELAY * 10 + index * 0.05}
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
        </div>
      </section>

      <section id="projects">
        <BlurFade delay={BLUR_FADE_DELAY * 11}>
          <ProjectsSection />
        </BlurFade>
      </section>

      <section id="hobbies">
        <div className="flex min-h-0 flex-col gap-y-4">
          <BlurFade delay={BLUR_FADE_DELAY * 15}>
            <h2 className="text-xl font-bold">Hobbies &amp; Interests</h2>
          </BlurFade>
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
                <BlurFade
                  key={hobby.name}
                  delay={BLUR_FADE_DELAY * 16 + id * 0.05}
                >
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
        </div>
      </section>

      <section id="photos">
        <BlurFade delay={BLUR_FADE_DELAY * 17}>
          <PhotosSection />
        </BlurFade>
      </section>
    </main>
  );
}
