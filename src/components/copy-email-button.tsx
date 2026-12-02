"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Footer "Email" pill: copies the address instead of opening a mail app.
 * If the browser refuses clipboard access, it falls back to the mailto link.
 */
export function CopyEmailButton({
  email,
  icon,
  className,
}: {
  email: string;
  /** Rendered icon element (a component can't be passed from a server component). */
  icon: React.ReactNode;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      window.location.href = `mailto:${email}`;
      return;
    }
    setCopied(true);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), 2000);
  }

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copy email address ${email}`}
      className={className}
    >
      {copied ? (
        <Check className="size-4 text-primary" aria-hidden />
      ) : (
        icon
      )}
      {/* Both labels share one grid cell so the pill keeps its width. */}
      <span className="grid">
        <span
          className={`col-start-1 row-start-1 transition-opacity duration-200 ${copied ? "opacity-0" : "opacity-100"}`}
        >
          Email
        </span>
        <span
          aria-hidden
          className={`col-start-1 row-start-1 text-primary transition-opacity duration-200 ${copied ? "opacity-100" : "opacity-0"}`}
        >
          Copied
        </span>
      </span>
      <span role="status" aria-live="polite" className="sr-only">
        {copied ? "Email address copied" : ""}
      </span>
    </button>
  );
}
