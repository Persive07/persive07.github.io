"use client";

import {
  Tooltip,
  TooltipArrow,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

/**
 * The "Incoming AI @ HP" badge: a light travels around its border
 * (see .beam-border in globals.css) and hovering or focusing it
 * reveals a short message.
 */
export function HpBadge({ text, note }: { text: string; note: string }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span
          tabIndex={0}
          className="beam-border group inline-flex w-fit cursor-default items-center gap-2.5 rounded-full border bg-background px-4 py-1.5 text-sm font-medium text-foreground shadow-sm transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background md:text-base"
        >
          <span className="relative flex size-2.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#40a02b] opacity-60 motion-reduce:animate-none dark:bg-[#a6e3a1]" />
            <span className="relative inline-flex size-2.5 rounded-full bg-[#40a02b] dark:bg-[#a6e3a1]" />
          </span>
          {text}
        </span>
      </TooltipTrigger>
      <TooltipContent
        side="bottom"
        sideOffset={8}
        className="rounded-xl bg-primary px-3 py-2 text-xs text-primary-foreground shadow-lg"
      >
        {note}
        <TooltipArrow className="fill-primary" />
      </TooltipContent>
    </Tooltip>
  );
}
