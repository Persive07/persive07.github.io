/**
 * The "Incoming AI @ HP" badge: a light travels around its border
 * (see .beam-border in globals.css).
 */
export function HpBadge({ text }: { text: string }) {
  return (
    <span className="beam-border inline-flex w-fit items-center rounded-full border bg-background px-4 py-1.5 text-sm font-medium text-foreground shadow-sm md:text-base">
      {text}
    </span>
  );
}
