import type { Metadata } from "next";
import { Link } from "next-view-transitions";
import Appointments from "@/components/appointments";
import Breadcrumbs from "@/components/breadcrumbs";
import PageIntro from "@/components/page-intro";
import DiagArrow from "@/components/icons/DiagArrow";
import ServiceCardClient, {
  type ServiceCardData,
} from "@/components/service-card-client";
import { containerClass } from "@/lib/layout";
import {
  getSquareServicesSafe,
  cardMeta,
  formatPrice,
  prefillVariationId,
  groupServices,
  serviceFacts,
  type SquareService,
} from "@/lib/square";
import { siteConfig } from "@/lib/site-config";
import {
  FALLBACK_FACTS,
  FALLBACK_SERVICES,
  type FallbackService,
} from "@/lib/fallback-services";

export const metadata: Metadata = {
  title: "Our Services | Moxie Beauty Studio",
  description:
    "Explore Moxie Beauty Studio's full range of lash and brow services — eyelash extensions, lash lift & tint, brow lamination, and more.",
  openGraph: {
    type: "website",
    url: "https://moxiebeautystudiowi.com/services",
    title: "Our Services | Moxie Beauty Studio",
    description:
      "Lash extensions, lash lift & tint, brow lamination, and more — by appointment in Rochester, WI.",
    images: [
      {
        url: "/images/hero-img.jpg",
        width: 1200,
        height: 630,
        alt: "Moxie Beauty Studio — lash and brow studio in Rochester, WI",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Services | Moxie Beauty Studio",
    description:
      "Lash extensions, lash lift & tint, brow lamination, and more.",
    images: ["/images/hero-img.jpg"],
  },
};

// ── Live service helpers ──────────────────────────────────────────────────────

/** Two-up card grid, with an extra card to complete an odd-numbered row. */
function ServiceGrid({ cards }: { cards: ServiceCardData[] }) {
  return (
    <div className="service-grid service-hover-fade">
      {cards.map((c) => (
        <ServiceCardClient key={c.serviceId ?? c.name} {...c} />
      ))}
      {cards.length % 2 === 1 && (
        <Link href="/contact" className="service-card service-card-invite">
          <span className="service-card-body">
            <span className="service-card-name font-nyght">Not sure which?</span>
            <span className="service-card-desc">
              Send us a message and we&apos;ll choose together.
            </span>
            <span className="service-card-arrow" aria-hidden="true">
              <DiagArrow />
            </span>
          </span>
        </Link>
      )}
    </div>
  );
}

/* ── Page ──────────────────────────────────────────────────────────────── */

export default async function ServicesPage() {
  const container = containerClass;

  // Attempt to load live services from Square
  let groups = {
    brow: [] as SquareService[],
    lash: [] as SquareService[],
    extras: [] as SquareService[],
  };
  let useLive = false;
  const live = await getSquareServicesSafe();
  if (live && live.length > 0) {
    groups = groupServices(live);
    useLive = true;
  }

  // Build per-section card arrays — live data if available, otherwise fallback
  function liveCards(svcs: SquareService[]) {
    return svcs.map((svc) => ({
      name: svc.name,
      desc: svc.description,
      meta: cardMeta(svc.variations),
      serviceId: svc.id,
      variationId: prefillVariationId(svc.variations),
    }));
  }

  // cSpell:ignore svcs

  const fallbackCards = (category: FallbackService["category"]) =>
    FALLBACK_SERVICES.filter((s) => s.category === category).map((s) => ({
      name: s.name,
      desc: s.desc,
      meta: s.cardMeta,
      serviceId: null,
      variationId: null,
    }));

  const browCards = useLive ? liveCards(groups.brow) : fallbackCards("brow");
  const lashCards = useLive ? liveCards(groups.lash) : fallbackCards("lash");
  const extrasCards = useLive
    ? liveCards(groups.extras)
    : fallbackCards("extras");

  const facts = live && useLive ? serviceFacts(live) : FALLBACK_FACTS;
  const minutes = (ms: number) => Math.round(ms / 60_000);

  // Build services JSON-LD from live data when available, fallback otherwise
  const allCards = [...browCards, ...lashCards, ...extrasCards];
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Services at Moxie Beauty Studio",
    itemListElement: allCards.map((c, i) => {
      const priceMatch = c.meta.find(
        (m) => m.startsWith("From ") || m.startsWith("$"),
      );
      const price = c.meta.includes("Complimentary")
        ? "0"
        : (priceMatch?.replace(/^From \$/, "").replace(/^\$/, "") ?? null);
      return {
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "Service",
          name: c.name,
          description: c.desc,
          provider: {
            "@type": "BeautySalon",
            name: siteConfig.name,
            url: siteConfig.url,
          },
          ...(price && {
            offers: {
              "@type": "Offer",
              price,
              priceCurrency: "USD",
              availability: "https://schema.org/InStock",
            },
          }),
        },
      };
    }),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      <main>
        {/* ── Page hero ─────────────────────────────────────────────────── */}
        <section className="info-band hero-band">
          <div className={container}>
            <Breadcrumbs page="Services & Pricing" href="/services" />

            <PageIntro
              title={
                <>
                  Quality work,
                  <br />
                  crafted with{" "}
                  <em className="font-nyght-italic text-(--accent)">care</em>.
                </>
              }
              lead={
                <>
                  A focused list of lash and brow services — each one designed
                  around the consultation we&apos;ll have before we begin. Prices
                  are starting points; final pricing reflects your shape, density,
                  and the time we spend together.
                </>
              }
              facts={[
                { k: "Starting at", v: formatPrice(facts.startingPriceCents) },
                {
                  k: "Sessions",
                  v:
                    facts.shortestMs != null && facts.longestMs != null ? (
                      <span>
                        {minutes(facts.shortestMs)} – {minutes(facts.longestMs)}{" "}
                        <em className="font-nyght-italic">min</em>
                      </span>
                    ) : (
                      "Varies"
                    ),
                },
                {
                  k: "Consultation",
                  v: <em className="font-nyght-italic text-(--accent-text)">Complimentary</em>,
                },
                { k: "Booking", v: "By appointment" },
              ]}
            />
          </div>
        </section>

        {/* ── I · Brow ──────────────────────────────────────────────────── */}
        {browCards.length > 0 && (
          <section id="brow" className="py-20">
            <div className={container}>
              <div className="grid lg:grid-cols-[minmax(0,420px)_minmax(0,540px)] gap-4 lg:gap-10 justify-between mb-10">
                <div>
                  <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-4">
                    I · Brow
                  </p>
                  <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
                    Thoughtfully{" "}
                    <em className="font-nyght-italic text-(--accent)">
                      shaped.
                    </em>{" "}
                    Beautifully yours.
                  </h2>
                </div>
                <p className="text-(--ink-soft) lg:pt-14 lg:self-end leading-relaxed text-pretty">
                  Whether you&apos;re looking for a fuller appearance, more
                  definition, or simply a little extra polish, every brow
                  service is thoughtfully customized to enhance your natural
                  features and create a look that feels effortless, balanced,
                  and uniquely you.
                </p>
              </div>

              <ServiceGrid cards={browCards} />
            </div>
          </section>
        )}

        {/* ── Price ribbon — shown when at least one adjacent section exists ── */}
        {(browCards.length > 0 || lashCards.length > 0) && (
          <section
            className="py-20 bg-(--foreground) dark:bg-(--rose-gold-50) z-50 relative"
            aria-label="A note on the way we work"
          >
            <div className={container}>
              <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--background) mb-6">
                A note on the way we work
              </p>
              <p className="font-nyght-italic text-[clamp(32px,5vw,64px)] text-(--background) leading-tight max-w-3xl text-balance">
                <span className="text-(--rose-gold-300) dark:text-(--rose-gold-500)">
                  Beautiful.
                </span>{" "}
                <span className="text-(--rose-gold-300) dark:text-(--rose-gold-500)">
                  Intentional.
                </span>{" "}
                Never one-size-fits-all.
              </p>
              <p className="mt-8 text-[12px] tracking-[0.2em] uppercase text-(--background)">
                Jackie · founder · est. 2021
              </p>
            </div>
          </section>
        )}

        {/* ── II · Lash ─────────────────────────────────────────────────── */}
        {lashCards.length > 0 && (
          <section id="lash" className="py-20">
            <div className={container}>
              <div className="grid lg:grid-cols-[minmax(0,420px)_minmax(0,540px)] gap-4 lg:gap-10 justify-between mb-10">
                <div>
                  <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-4">
                    II · Lash
                  </p>
                  <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
                    Customized for your{" "}
                    <em className="font-nyght-italic text-(--accent)">eyes.</em>{" "}
                    Designed for your life.
                  </h2>
                </div>
                <p className="text-(--ink-soft) lg:pt-14 lg:self-end leading-relaxed text-pretty">
                  Beautiful lashes should feel effortless. Every lash set is
                  thoughtfully customized to your eye shape, natural lashes,
                  lifestyle, and beauty goals to create a look that feels
                  comfortable, flattering, and uniquely you.
                </p>
              </div>

              <ServiceGrid cards={lashCards} />
            </div>
          </section>
        )}

        {/* ── III · Extras ──────────────────────────────────────────────── */}
        {extrasCards.length > 0 && (
          <section id="extras" className="pb-20">
            <div className={container}>
              <div className="grid lg:grid-cols-[380px_1fr] gap-16 mb-10">
                <div>
                  <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-4">
                    III · Extras
                  </p>
                  <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
                    Small{" "}
                    <em className="font-nyght-italic text-(--accent)">
                      finishes,
                    </em>{" "}
                    &amp; first visits.
                  </h2>
                </div>
                <p className="text-(--ink-soft) lg:pt-14 lg:self-end leading-relaxed">
                  A handful of tidy-ups and additions that pair well with the
                  services above — and the consultation you&apos;ll want if
                  it&apos;s your first time here.
                </p>
              </div>

              <ServiceGrid cards={extrasCards} />
            </div>
          </section>
        )}

        {/* ── Booking CTA ───────────────────────────────────────────────── */}
        <Appointments context="services" />
      </main>
    </>
  );
}
