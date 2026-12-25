"use client";

import { useTheme } from "@/providers/theme-provider";
import { useSyncExternalStore } from "react";
import SparkleIcon from "@/components/icons/SparkleIcon";

// SSR-safe "has this mounted on the client yet" flag — avoids a setState
// call inside a useEffect body just to force a post-hydration re-render.
const noopSubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

// ── Inline icons ─────────────────────────────────────────────────────────────
// Kept as local components so we don't pull in a full icon library for two glyphs.

function SunIcon({ className }: { className?: string }) {
  // Delicate 8-ray sun — centre disc + radiating strokes
  const rays = Array.from({ length: 8 }, (_, i) => i * 45);
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 11 11"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <circle cx="5.5" cy="5.5" r="2.1" fill="currentColor" />
      {rays.map((deg) => {
        const rad = (deg * Math.PI) / 180;
        return (
          <line
            key={deg}
            x1={5.5 + Math.cos(rad) * 3.3}
            y1={5.5 + Math.sin(rad) * 3.3}
            x2={5.5 + Math.cos(rad) * 5.1}
            y2={5.5 + Math.sin(rad) * 5.1}
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

// ── Component ────────────────────────────────────────────────────────────────

const iconMotion =
  "col-start-1 row-start-1 transition-[rotate,scale,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";

export default function ThemeSwitch() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  // Until mounted the saved theme is unknown, so render hidden but full size.
  const isDark = mounted && theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      // Starts with the visible words so voice control can find it by them
      aria-label={
        isDark
          ? "Dark mode. Switch to light mode"
          : "Light mode. Switch to dark mode"
      }
      className={[
        // Same shape and lettering as the small buttons
        "inline-flex h-9 items-center gap-2 rounded-full border pl-3 pr-4 cursor-pointer select-none",
        "text-[11px] font-medium uppercase tracking-[0.18em] text-(--foreground)",
        "border-[color-mix(in_oklab,var(--accent)_55%,transparent)]",
        "bg-[color-mix(in_oklab,var(--accent)_9%,transparent)]",
        "hover:bg-[color-mix(in_oklab,var(--accent)_20%,transparent)]",
        "transition-colors duration-300",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)",
        mounted ? "" : "invisible",
      ].join(" ")}
    >
      {/* Sun turns into the brand star */}
      <span aria-hidden="true" className="grid place-items-center text-(--accent)">
        <span
          className={`${iconMotion} ${isDark ? "opacity-0 scale-30 rotate-135" : "opacity-100 scale-100 rotate-0"}`}
        >
          <SunIcon className="size-4" />
        </span>
        <span
          className={`${iconMotion} ${isDark ? "opacity-100 scale-100 rotate-0" : "opacity-0 scale-20 -rotate-180"}`}
        >
          <SparkleIcon className="size-4" />
        </span>
      </span>

      {/* Both names share one cell, so the width never changes */}
      <span aria-hidden="true" className="grid whitespace-nowrap">
        <span className={`col-start-1 row-start-1 ${isDark ? "invisible" : ""}`}>
          Light mode
        </span>
        <span className={`col-start-1 row-start-1 ${isDark ? "" : "invisible"}`}>
          Dark mode
        </span>
      </span>
    </button>
  );
}
