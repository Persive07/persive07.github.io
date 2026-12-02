import { Fragment } from "react";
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
  "inline-flex items-center rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SiteFooter() {
  const links = [
    { name: "Resume", url: DATA.resumeUrl },
    ...Object.values(DATA.contact.social).map((social) => ({
      name: social.name,
      url: social.url,
    })),
  ];

  return (
    <footer className="mt-24 flex flex-col items-center gap-8 border-t pt-10">
      <nav
        aria-label="Links"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
      >
        {links.map(({ name, url }, id) => (
          <Fragment key={name}>
            {id > 0 && (
              <span aria-hidden className="h-4 w-px bg-muted-foreground/40" />
            )}
            {url.startsWith("mailto:") ? (
              <CopyEmailButton email={DATA.contact.email} className={LINK_CLASS} />
            ) : (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={LINK_CLASS}
              >
                {name}
              </a>
            )}
          </Fragment>
        ))}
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
