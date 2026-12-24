"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import SparkleIcon from "@/components/icons/SparkleIcon";

// SSR-safe "has this mounted on the client yet" flag — needed because the
// back-to-top button is rendered via a portal into document.body, which
// doesn't exist during server rendering. Same pattern as ThemeSwitch's
// useMounted in components/theme-toggle.tsx.
const noopSubscribe = () => () => {};
function useMounted() {
  return useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
}

export interface JumpNavItem {
  /** Id of the target section this link jumps to (no leading "#"). */
  id: string;
  /** Visible link text. */
  label: string;
}

/**
 * The section being read: the last one whose top has reached `line` (pixels
 * from the top of the viewport), or the first before any has.
 */
export function currentSectionId(
  sections: { id: string; top: number }[],
  line: number,
): string | null {
  let current = sections[0]?.id ?? null;
  for (const { id, top } of sections) {
    if (top <= line) current = id;
  }
  return current;
}

// How much text below a pinned title is faded rather than cut off.
const FADE_PX = 20;

/**
 * CSS mask for text scrolling under a pinned title, of which the top `hidden`
 * pixels are under it. Fading the text itself means the title needs no backing,
 * so the page's moving background shows through unbroken.
 */
export function fadeUnder(hidden: number): string {
  if (hidden <= 0) return "";
  const solid = hidden + Math.min(hidden, FADE_PX);
  return `linear-gradient(transparent ${hidden}px, #000 ${solid}px)`;
}

const BACK_TO_TOP_THRESHOLD_PX = 600;
// How far down the screen a section's top must come to count as current.
const currentLine = () => Math.min(window.innerHeight * 0.4, 360);

/** Runs `update` now and again on every scroll or resize. */
function onScrollAndResize(update: () => void) {
  update();
  window.addEventListener("scroll", update, { passive: true });
  window.addEventListener("resize", update);
  return () => {
    window.removeEventListener("scroll", update);
    window.removeEventListener("resize", update);
  };
}

function ServiceList({
  items,
  currentId,
  onSelect,
  className,
}: {
  items: JumpNavItem[];
  currentId: string | null;
  onSelect?: () => void;
  className: string;
}) {
  return (
    <ul className={`list-none ${className}`}>
      {items.map(({ id, label }) => {
        const isCurrent = currentId === id;
        return (
          <li key={id}>
            <a
              href={`#${id}`}
              onClick={onSelect}
              aria-current={isCurrent ? "location" : undefined}
              className={`flex min-h-11 items-center gap-2 lg:gap-3.5 py-1.5 font-nyght text-lg lg:text-2xl leading-tight transition-colors hover:text-(--foreground) ${
                isCurrent ? "text-(--foreground)" : "text-(--ink-mute)"
              }`}
            >
              <SparkleIcon
                className={`shrink-0 text-(--accent) transition-opacity lg:size-3.5 ${
                  isCurrent ? "opacity-100" : "opacity-0"
                }`}
              />
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

/** The list of sections, with a star on the one being read. */
export default function JumpNav({
  items,
  ariaLabel,
}: {
  items: JumpNavItem[];
  /** Accessible name for the <nav> landmark. */
  ariaLabel: string;
}) {
  const mounted = useMounted();
  const [currentId, setCurrentId] = useState<string | null>(
    items[0]?.id ?? null,
  );
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(
    () =>
      onScrollAndResize(() => {
        setShowBackToTop(window.scrollY > BACK_TO_TOP_THRESHOLD_PX);
        const sections = items.flatMap(({ id }) => {
          const el = document.getElementById(id);
          return el ? [{ id, top: el.getBoundingClientRect().top }] : [];
        });
        setCurrentId(currentSectionId(sections, currentLine()));
      }),
    [items],
  );

  const scrollToTop = () => {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
  };

  return (
    <>
      <nav aria-label={ariaLabel}>
        <ServiceList
          items={items}
          currentId={currentId}
          className="grid grid-cols-2 gap-x-3 lg:flex lg:flex-col"
        />
      </nav>
      {mounted &&
        createPortal(
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            // Portaled to <body>, so it stacks above everything in
            // .site-container — globals.css hides it under the menu/overlay.
            data-back-to-top
            className={`md:hidden fixed bottom-6 right-5 z-50 flex h-11 w-11 items-center justify-center rounded-full border border-(--line-soft) bg-(--background)/90 backdrop-blur-md text-(--foreground) shadow-lg transition-opacity duration-300 ${
              showBackToTop
                ? "opacity-100 pointer-events-auto"
                : "opacity-0 pointer-events-none"
            }`}
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M8 13V3M8 3L3 8M8 3L13 8"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>,
          document.body,
        )}
    </>
  );
}

/**
 * A section's title and text, with the title pinned under the site header while
 * the text is read. Where the side list isn't on screen (narrow or short
 * windows) the title also holds a menu for jumping to another section.
 */
export function PinnedSection({
  id,
  title,
  items,
  index,
  children,
}: {
  /** Id for the <h2>, so the section can be labelled by it. */
  id: string;
  title: string;
  items: JumpNavItem[];
  /** Position of this section in `items`. */
  index: number;
  children: React.ReactNode;
}) {
  const barRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const menuId = `${id}-menu`;

  useEffect(
    () =>
      onScrollAndResize(() => {
        const bar = barRef.current;
        const body = bodyRef.current;
        if (!bar || !body) return;
        body.style.maskImage = fadeUnder(
          bar.getBoundingClientRect().bottom - body.getBoundingClientRect().top,
        );
      }),
    [],
  );

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <>
      <div
        ref={barRef}
        className="sticky top-[94px] lg:top-[111px] z-60 flex items-center justify-between gap-4 py-4"
      >
        <h2 id={id} className="font-nyght text-3xl lg:text-4xl leading-tight">
          {title}
        </h2>
        <div ref={menuRef} className="lg:tall:hidden">
          <button
            ref={buttonRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={`${index + 1} of ${items.length}, jump to another service`}
            className="flex min-h-11 items-center gap-2 whitespace-nowrap text-[11px] tracking-[0.15em] uppercase text-(--ink-mute)"
          >
            {index + 1} of {items.length}
            <svg
              width="10"
              height="10"
              viewBox="0 0 10 10"
              fill="none"
              aria-hidden="true"
              className={open ? "rotate-180" : undefined}
            >
              <path
                d="M2 3.5 5 6.5 8 3.5"
                stroke="currentColor"
                strokeWidth="1.4"
              />
            </svg>
          </button>
          <div id={menuId} hidden={!open}>
            <ServiceList
              items={items}
              currentId={items[index]?.id ?? null}
              onSelect={() => setOpen(false)}
              className="absolute inset-x-0 top-full rounded-xl border border-(--line-soft) bg-(--background) px-4 py-2 shadow-lg"
            />
          </div>
        </div>
      </div>
      {/* Printing must show everything, whatever the scroll position. */}
      <div ref={bodyRef} className="print:![mask-image:none]">
        {children}
      </div>
    </>
  );
}
