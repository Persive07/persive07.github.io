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
// "3 Dec 2026": short month names written out, so every month has three
// letters (the built-in British format writes September as "Sept").
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const BUILT_PARTS = Object.fromEntries(
  new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "numeric",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  })
    .formatToParts(BUILT_AT)
    .map((part) => [part.type, part.value])
);
const BUILT_DATE = `${Number(BUILT_PARTS.day)} ${MONTHS[Number(BUILT_PARTS.month) - 1]} ${BUILT_PARTS.year}`;
// YYYY-MM-DD in India time, for the machine-readable <time> tag.
const BUILT_ISO = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Asia/Kolkata",
}).format(BUILT_AT);

const LINK_CLASS =
  "inline-flex items-center rounded-sm text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background";

export function SiteFooter() {
  const links = [
    { name: "Resume", url: DATA.resumeUrl },
    ...Object.values(DATA.contact.social).map((social) => ({
      name: social.name,
      url: social.url,
    })),
  ];

  // One line on laptops: copyright and date on the left, links on the
  // right. On narrower screens the two stack, links first.
  return (
    <footer className="mt-24 flex flex-col-reverse items-center gap-3 border-t pt-8 md:flex-row md:justify-between md:gap-4">
      <p className="text-center text-xs text-muted-foreground md:whitespace-nowrap md:text-left">
        &copy; {BUILT_YEAR} {DATA.name} · Last updated on{" "}
        <time dateTime={BUILT_ISO}>{BUILT_DATE}</time>
      </p>

      <nav
        aria-label="Links"
        className="flex items-center gap-x-3 whitespace-nowrap"
      >
        {links.map(({ name, url }, id) => (
          <Fragment key={name}>
            {id > 0 && (
              <span aria-hidden className="h-3.5 w-px bg-muted-foreground/40" />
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
    </footer>
  );
}
