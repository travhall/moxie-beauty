import Button from "./button";
import ServiceCardClient, { type ServiceCardData } from "./service-card-client";
import {
  getSquareServicesSafe,
  cardMeta,
  prefillVariationId,
} from "@/lib/square";
import { FALLBACK_SERVICES } from "@/lib/fallback-services";

const TEASER_SERVICE_IDS = [
  "brow-lamination-shape",
  "signature-lash-set",
  "volume-lash-set",
  "lash-lift-tint",
  "microblading",
  "first-visit-consult",
];

// ── Section ───────────────────────────────────────────────────────────────────

export default async function Services() {
  // Attempt to load live services from Square
  const liveServices = (await getSquareServicesSafe()) ?? [];
  const useLive = liveServices.length > 0;

  // First 6 live services, or hardcoded fallback
  const displayServices: ServiceCardData[] = useLive
    ? liveServices.slice(0, 6).map((svc) => ({
        name: svc.name,
        desc: svc.description,
        meta: cardMeta(svc.variations),
        serviceId: svc.id,
        variationId: prefillVariationId(svc.variations),
      }))
    : TEASER_SERVICE_IDS.map((id) => {
        const svc = FALLBACK_SERVICES.find((s) => s.id === id);
        if (!svc) throw new Error(`Unknown fallback service id: ${id}`);
        return {
          name: svc.name,
          desc: svc.teaserDesc ?? svc.desc,
          meta: svc.cardMeta,
          serviceId: null,
          variationId: null,
        };
      });

  return (
    <section
      id="Services"
      tabIndex={-1}
      aria-label="Services section"
      className="pt-20 pb-32 lg:pb-40"
    >
      <div className="max-w-335 mx-auto px-10 max-[720px]:px-5.5">
        {/* ── Section header ───────────────────────────────────────────── */}
        <div className="grid lg:grid-cols-[1fr_1.4fr] gap-6 lg:gap-20 items-end mb-16 lg:mb-20">
          <div>
            <p className="flex items-center gap-3 font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-5">
              <span
                className="inline-block w-1.25 h-1.25 rounded-full bg-(--accent) shrink-0"
                aria-hidden="true"
              />
              Services
            </p>
            <h2 className="font-nyght text-5xl lg:text-6xl leading-none tracking-tight text-balance">
              What we{" "}
              <span className="font-nyght-italic text-(--accent)">do</span>
              ,{" "}
              <br className="hidden lg:block" />
              beautifully &amp;
              intentionally.
            </h2>
          </div>
          <p className="text-[17px] leading-relaxed text-(--ink-soft) max-w-[56ch] lg:justify-self-end">
            Every appointment begins with a one on one consultation. We map your
            features, talk through how you want to look and feel, and tailor the
            work from there. No two faces are the same &mdash; your brows
            shouldn&rsquo;t be either.
          </p>
          {/* cSpell:ignore shouldn */}
        </div>

        {/* ── Service cards — three across on desktop ─────────────────── */}
        <div className="service-grid service-grid-three service-hover-fade">
          {displayServices.map((svc) => (
            <ServiceCardClient key={svc.serviceId ?? svc.name} {...svc} />
          ))}
        </div>

        {/* ── Footer CTA ───────────────────────────────────────────────── */}
        <div className="mt-12">
          <Button variant="outline" href="/services" showArrow>
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
