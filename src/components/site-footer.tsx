import { ArrowUpRight, FileTextIcon } from "lucide-react";
import { CopyEmailButton } from "@/components/copy-email-button";
import { DATA } from "@/data/resume";

// The site is built into static files, so this runs once at each publish:
// "Last updated" is the day the site was last built (India time).
const BUILT_AT = new Date();
const BUILT_YEAR = new Intl.DateTimeFormat("en-GB", {
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(BUILT_AT);
const BUILT_DATE = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Kolkata",
}).format(BUILT_AT);
// YYYY-MM-DD in India time, for the machine-readable <time> tag.
const BUILT_ISO = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
}).format(BUILT_AT);

const LINK_CLASS =
  "group inline-flex items-center gap-2 rounded-full border bg-background px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SiteFooter() {
  const links = [
    { name: "Resume", url: DATA.resumeUrl, icon: FileTextIcon, newTab: true },
    ...Object.values(DATA.contact.social).map((social) => ({
      name: social.name,
      url: social.url,
      icon: social.icon,
      newTab: social.url.startsWith("http"),
    })),
  ];

  return (
    <footer className="mt-24 flex flex-col items-center gap-8 border-t pt-10">
      <nav aria-label="Links" className="flex flex-wrap justify-center gap-2">
        {links.map(({ name, url, icon: Icon, newTab }) =>
          url.startsWith("mailto:") ? (
            <CopyEmailButton
              key={name}
              email={DATA.contact.email}
              icon={<Icon className="size-4" />}
              className={LINK_CLASS}
            />
          ) : (
            <a
              key={name}
              href={url}
              target={newTab ? "_blank" : undefined}
              rel={newTab ? "noopener noreferrer" : undefined}
              className={LINK_CLASS}
            >
              <Icon className="size-4" />
              {name}
              {newTab && (
                <ArrowUpRight
                  className="size-3.5 -ml-0.5 opacity-50 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                  aria-hidden
                />
              )}
            </a>
          )
        )}
      </nav>

      <div className="flex flex-col items-center gap-1 text-xs text-muted-foreground sm:flex-row sm:gap-3">
        <span>
          &copy; {BUILT_YEAR} {DATA.name}
        </span>
        <span aria-hidden className="hidden sm:inline">
          ·
        </span>
        <span>
          Last updated on <time dateTime={BUILT_ISO}>{BUILT_DATE}</time>
        </span>
      </div>
    </footer>
  );
}
