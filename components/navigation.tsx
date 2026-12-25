"use client";

import { useEffect, useRef, useState } from "react";
import { Link } from "next-view-transitions";
import { usePathname } from "next/navigation";
import Logo from "./logo";
import Button from "./button";
import { useBooking } from "@/context/BookingContext";
import { siteConfig } from "@/lib/site-config";

interface NavItem {
  /** Display label in the navigation */
  name: string;
  /** Page route — used as the link href */
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { name: "Our Services", href: "/services" },
  { name: "Your Visit", href: "/visit" },
  { name: "Our Story", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export default function Navigation() {
  const { openBooking } = useBooking();
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock body scroll when drawer is open
  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => document.body.classList.remove("menu-open");
  }, [menuOpen]);

  // Close drawer on Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  // Active-state: purely route-based
  const pathname = usePathname();
  const isNavActive = (item: NavItem) => pathname.startsWith(item.href);

  // Close drawer when navigation commits — so the drawer closes to reveal the
  // incoming page rather than the outgoing one. Adjusted during render (the
  // React-endorsed pattern for "reset state when a value changes") by comparing
  // against the previous pathname held in state, which avoids calling setState
  // synchronously inside an effect and the resulting cascading renders.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setMenuOpen(false);
  }

  // Transparent-at-top effect: fade in background + shadow on scroll
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    // Sync initial state without calling setState synchronously in the effect body
    const raf = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // ── Focus management ───────────────────────────────────────────────────────
  // Move focus into the drawer on open; return it to the trigger on close.
  const hamburgerRef = useRef<HTMLButtonElement>(null);
  const drawerFirstLinkRef = useRef<HTMLAnchorElement>(null);
  const hasOpenedMenuRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      hasOpenedMenuRef.current = true;
      // Defer so the drawer is visible before focus moves
      requestAnimationFrame(() => drawerFirstLinkRef.current?.focus());
    } else if (hasOpenedMenuRef.current) {
      hamburgerRef.current?.focus();
    }
  }, [menuOpen]);

  return (
    <>
      {/* ── Sticky header ─────────────────────────────────────────────── */}
      {/* NOTE: pinned content sits just below this header (Aftercare's section
          titles at `top-[94px] lg:top-[111px]`, the Policies and Aftercare side
          columns at `top-[141px]`). Re-check those if you resize it. */}
      <header
        className={`sticky max-w-335 mx-2 xl:mx-auto p-4 rounded-full top-4 z-80 transition-[background-color,border-color,box-shadow] duration-150 ${
          scrolled
            ? "bg-(--background)/92 backdrop-blur-md backdrop-contrast-150 border-b border-(--line-soft) shadow-[inset_0_1px_0_0_color-mix(in_oklab,white_80%,transparent),inset_0_-1px_0_0_color-mix(in_oklab,var(--midnite-800)_10%,transparent)] dark:shadow-[inset_0_1px_0_0_color-mix(in_oklab,var(--ivory-rose-50)_60%,transparent),0_6px_24px_-16px_color-mix(in_oklab,var(--midnite-800)_22%,transparent)]"
            : "bg-transparent border-b border-transparent shadow-none"
        }`}
      >
        <div className="">
          <div className="flex items-center justify-between">
            {/* Brand */}
            <Link
              href="/"
              className="inline-flex ms-4 rounded-sm"
              aria-label="Moxie Beauty Studio — Home"
            >
              <Logo placement="header" />
            </Link>

            {/* Desktop nav links */}
            <nav
              className="nav-quiet hidden lg:flex items-center gap-10"
              aria-label="Main navigation"
            >
              {NAV_ITEMS.map((item) => {
                const isActive = isNavActive(item);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={[
                      "px-3 py-2 text-sm font-semibold tracking-[0.06em] no-underline rounded-full",
                      "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)",
                      isActive
                        ? "text-(--accent-text) bg-[color-mix(in_oklab,var(--accent)_18%,var(--background))] shadow-[inset_0_1px_0_0_color-mix(in_oklab,white_60%,transparent),inset_0_-1px_0_0_color-mix(in_oklab,var(--midnite-800)_10%,transparent)] pointer-events-none"
                        : "text-(--ink-soft) hover:text-(--foreground)",
                    ].join(" ")}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right side */}
            <div className="flex items-center gap-3">
              {/* Book Now — desktop only */}
              <Button
                onClick={() => openBooking()}
                size="sm"
                variant="outline"
                className="hidden lg:inline-flex"
              >
                Book Now
              </Button>

              {/* Hamburger — tablet + mobile */}
              <button
                ref={hamburgerRef}
                type="button"
                className="lg:hidden w-11 h-11 flex flex-col items-center justify-center gap-1.25 rounded-full border border-(--line) bg-transparent cursor-pointer transition-colors duration-300 hover:border-(--accent) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--accent)"
                aria-expanded={menuOpen}
                aria-controls="nav-mobile-drawer"
                aria-label={menuOpen ? "Close menu" : "Open menu"}
                onClick={() => setMenuOpen((v) => !v)}
              >
                <span
                  className={`block w-4.5 h-[1.5px] rounded-sm bg-(--foreground) origin-center transition-transform duration-350 ${menuOpen ? "translate-y-[6.5px] rotate-45" : ""}`}
                />
                <span
                  className={`block w-4.5 h-[1.5px] rounded-sm bg-(--foreground) transition-opacity duration-200 ${menuOpen ? "opacity-0" : ""}`}
                />
                <span
                  className={`block w-4.5 h-[1.5px] rounded-sm bg-(--foreground) origin-center transition-transform duration-350 ${menuOpen ? "translate-y-[-6.5px] -rotate-45" : ""}`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ── Mobile / tablet drawer ─────────────────────────────────────── */}
      {/* Rendered outside the header to escape its backdrop-filter stacking context */}
      <div
        id="nav-mobile-drawer"
        className={`nav-mobile-drawer bg-(--background) lg:hidden ${menuOpen ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        inert={!menuOpen || undefined}
      >
        <div className="px-8 pt-32 flex flex-col">
          {/* Big display links */}
          <nav aria-label="Mobile navigation">
            {NAV_ITEMS.map((item, index) => {
              const isActive = isNavActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={index === 0 ? drawerFirstLinkRef : undefined}
                  className={[
                    "drawer-item",
                    // Base — vertical accent bar grows from center on left edge
                    "block font-nyght text-[clamp(36px,8vw,52px)] leading-none no-underline py-4.5 border-b border-(--line-soft) tracking-[-0.01em] relative pl-0",
                    "before:content-[''] before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:rounded-full before:bg-(--accent)",
                    "before:origin-center before:transition-transform before:duration-400 before:ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "transition-all duration-250",
                    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-(--accent)",
                    isActive
                      ? "text-(--accent) before:scale-y-100 pl-4"
                      : "text-(--foreground) hover:text-(--accent) hover:pl-4 before:scale-y-0 hover:before:scale-y-100",
                  ].join(" ")}
                  style={
                    {
                      "--drawer-delay": `${0.05 + index * 0.055}s`,
                    } as React.CSSProperties
                  }
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* CTA buttons */}
          <div
            className="drawer-item mt-9 flex flex-col items-start gap-3"
            style={{ "--drawer-delay": "0.28s" } as React.CSSProperties}
          >
            <Button
              size="sm"
              showArrow
              onClick={() => {
                setMenuOpen(false);
                openBooking();
              }}
            >
              Book an Appointment
            </Button>
            <Button
              variant="ghost"
              size="sm"
              href={siteConfig.address.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Get Directions (opens in new tab)"
            >
              Get Directions
            </Button>
          </div>

          {/* Meta: hours + address */}
          <div
            className="drawer-item mt-11 pt-7 border-t border-(--line-soft) flex flex-col gap-5"
            style={{ "--drawer-delay": "0.36s" } as React.CSSProperties}
          >
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) font-medium">
                Hours
              </p>
              <p className="font-nyght text-[19px] text-(--foreground) mt-1">
                {siteConfig.hours.display}
              </p>
              <p className="text-sm text-(--ink-soft) mt-0.5">
                {siteConfig.hours.note}
              </p>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) font-medium">
                Phone
              </p>
              <a
                href={siteConfig.contact.phoneHref}
                className="font-nyght text-[19px] text-(--foreground) mt-1 block hover:text-(--accent) transition-colors"
              >
                {siteConfig.contact.phone}
              </a>
            </div>
            <div>
              <p className="text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) font-medium">
                Location
              </p>
              <a
                href={siteConfig.address.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${siteConfig.address.short} (opens in new tab)`}
                className="font-nyght text-[19px] text-(--foreground) mt-1 block hover:text-(--accent) transition-colors"
              >
                {siteConfig.address.short}
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative fade under the header — must never take clicks. Only once
          scrolled: at the top it would wash out the page header's fill. */}
      <div
        aria-hidden="true"
        className={`w-full h-32 bg-linear-to-b from-(--background) fixed top-0 z-40 pointer-events-none transition-opacity duration-150 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
      />
    </>
  );
}
