"use client";

import type { PointerEvent } from "react";
import { useBooking } from "@/context/BookingContext";
import DiagArrow from "./icons/DiagArrow";
import { parseBadge } from "@/lib/parse-badge";
import { splitCardMeta } from "@/lib/card-meta";

export interface ServiceCardData {
  name: string;
  desc: string;
  meta: string[];
  /** Square catalog *item* ID, for the link to the service's own page */
  serviceId: string | null;
  /** Set when the service has one variation, so booking can skip to the calendar */
  variationId: string | null;
}

/** Lets the card's glow follow the cursor. */
function trackPointer(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  const box = card.getBoundingClientRect();
  card.style.setProperty("--glow-x", `${event.clientX - box.left}px`);
  card.style.setProperty("--glow-y", `${event.clientY - box.top}px`);
}

export default function ServiceCardClient({
  name,
  desc,
  meta,
  serviceId,
  variationId,
}: ServiceCardData) {
  const { openBooking } = useBooking();

  const { badge, displayName } = parseBadge(name);
  const { price, details } = splitCardMeta(meta);

  return (
    <button
      type="button"
      onClick={() =>
        openBooking(
          serviceId ?? undefined,
          displayName,
          variationId ?? undefined,
        )
      }
      onPointerMove={trackPointer}
      className="service-card"
    >
      <span className="sr-only">Book </span>
      {badge && (
        <span className="service-card-badge font-nyght-bold">{badge}</span>
      )}
      <span className="service-card-body">
        <h3 className="service-card-name font-nyght">{displayName}</h3>
        <span className="service-card-desc">{desc}</span>
        <span className="service-card-price">
          {price && (
            <span
              className={
                price.from
                  ? "service-card-amount font-nyght"
                  : "service-card-amount service-card-amount-flat font-nyght-italic"
              }
            >
              {price.from && <i className="font-nyght-italic">from</i>}{" "}
              {price.value}
            </span>
          )}
          {details.map((detail) => (
            <span key={detail} className="service-card-detail">
              {detail}
            </span>
          ))}
        </span>
        <span className="service-card-arrow" aria-hidden="true">
          <DiagArrow />
        </span>
      </span>
    </button>
  );
}
