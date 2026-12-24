import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "next-view-transitions";
import Appointments from "@/components/appointments";
import Breadcrumbs from "@/components/breadcrumbs";
import PageIntro from "@/components/page-intro";
import FramedPhoto from "@/components/framed-photo";
import DiagArrow from "@/components/icons/DiagArrow";
import { siteConfig } from "@/lib/site-config";
import { containerClass } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Your Visit | Moxie Beauty Studio",
  description:
    "What to expect at Moxie Beauty Studio — from booking through aftercare. Your complete appointment guide.",
  openGraph: {
    type: "website",
    url: "https://moxiebeautystudiowi.com/visit",
    title: "Your Visit | Moxie Beauty Studio",
    description:
      "What to expect at Moxie Beauty Studio — from booking through aftercare.",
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
    title: "Your Visit | Moxie Beauty Studio",
    description:
      "What to expect at Moxie Beauty Studio, from booking through aftercare.",
    images: ["/images/hero-img.jpg"],
  },
};

/* ── Before you arrive ─────────────────────────────────────────────────── */
const prepNotes = [
  {
    service: "Every visit",
    meta: "All services",
    items: [
      "Arrive a few minutes early, settle in, and make yourself comfortable",
      "To keep things calm for all guests, we kindly ask that children not accompany you",
      "Allergies, sensitivities, or concerns? Let us know ahead of time",
    ],
  },
  {
    service: "Lash Extensions",
    meta: "Up to 2 hours for a full set",
    items: [
      "Arrive with completely clean lashes — no mascara, no residue, including bottom lashes",
      "Limit caffeine beforehand if it makes you jittery; it helps you stay still",
    ],
  },
  {
    service: "Lash Fills",
    meta: "30 – 75 min",
    items: [
      "Clean lashes required — no mascara or product residue",
      "1-week fill: 30 min · 2-week: 60 min · 3-week: 75 min",
      "Not sure you have enough lashes for a fill? Text us a photo first",
    ],
  },
  {
    service: "Lash Lift & Tint",
    meta: "90 minutes",
    items: [
      "Come with clean lashes, free of mascara and residue",
      "Limit caffeine if it makes you jittery",
    ],
  },
  {
    service: "Brow Lamination",
    meta: "Bring your brow makeup",
    items: [
      "Wear your usual brow makeup — it helps us see what you like",
      "Avoid retinol and retinoid products for at least 3 days prior",
      "No Accutane use within the past 6 months",
    ],
  },
  {
    service: "Microblading",
    meta: "About two weeks of healing",
    items: [
      "A consultation is recommended before your first appointment",
      "Brow shape, color, and treatment are customized to your features",
      "Keep dry for the first 3 days; avoid swimming and heavy sweating while healing",
      "A perfecting touch-up is recommended 6–8 weeks later",
    ],
  },
];
// cSpell:ignore retinoid

/* ── Change of plans — wording follows app/policies ────────────────────── */
const planNotes = [
  {
    label: "Cancelling",
    lead: "Need to",
    accent: "cancel?",
    body: "Give at least 24 hours’ notice. Later cancellations are charged 50% of the service fee, and a no-show may be charged 100%.",
  },
  {
    label: "Arrival",
    lead: "Running",
    accent: "late?",
    body: "Your service may be shortened, and the full fee still applies. At 15 minutes or more, you may be asked to reschedule and charged a cancellation fee.",
  },
  {
    label: "Payment",
    lead: "Cash or",
    accent: "card.",
    body: "Cash and credit cards are accepted. A card is required to hold your appointment.",
  },
];

const textLink =
  "whitespace-nowrap text-(--foreground) hover:text-(--accent) transition-colors underline underline-offset-4";

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function VisitPage() {
  const container = containerClass;

  return (
    <>
      <main>
        {/* ── Page hero ─────────────────────────────────────────────────── */}
        <section className="info-band hero-band">
          <div className={container}>
            <Breadcrumbs page="Your Visit" href="/visit" />

            <PageIntro
              title={
                <>
                  Your appointment,
                  <br />
                  start to{" "}
                  <em className="font-nyght-italic text-(--accent)">finish.</em>
                </>
              }
              lead={
                <>
                  Every appointment is tailored to the service you&apos;re receiving
                  and the experience you prefer. Here&apos;s what you can expect, from
                  booking to checkout.
                </>
              }
              facts={[
                { k: "Booking", v: "Online via Square" },
                { k: "To cancel", v: "24 hours’ notice" },
                { k: "Payment", v: "Cash or card" },
                {
                  k: "Parking",
                  v: (
                    <span>
                      <em className="font-nyght-italic text-(--accent-text)">Free</em>, out front
                    </span>
                  ),
                },
              ]}
            />
          </div>
        </section>

        {/* ── Journey steps ─────────────────────────────────────────────── */}
        <section className="pt-20 pb-6">
          <div className={container}>
            {/* Step 01 — Book */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-14">
              <div>
                <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) mb-5">
                  01 · Book
                </p>
                <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance mb-6">
                  Find a{" "}
                  <em className="font-nyght-italic text-(--accent)">
                    quiet hour
                  </em>{" "}
                  for yourself.
                </h2>
                <p className="text-(--ink-soft) leading-relaxed mb-5">
                  Pick your service and time through Square, and you&apos;ll get
                  a confirmation and reminders.
                </p>
                <p className="text-(--ink-soft) leading-relaxed">
                  New here or not sure what to choose?{" "}
                  <a href={siteConfig.contact.smsHref} className={textLink}>
                    Reach out
                  </a>{" "}
                  and we&apos;ll help.
                </p>
              </div>
              <FramedPhoto lean="right" className="aspect-4/3">
                <Image
                  src="/images/moxie-visit-flowers.jpg"
                  alt="White flowers hanging in the warmly lit studio"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                  loading="eager"
                />
              </FramedPhoto>
            </div>
            {/* Step 02 — Prepare */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-14">
              <div className="lg:order-2">
                <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) mb-5">
                  02 · Prepare
                </p>
                <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance mb-6">
                  Arrive as{" "}
                  <em className="font-nyght-italic text-(--accent)">
                    yourself.
                  </em>
                </h2>
                <p className="text-(--ink-soft) leading-relaxed mb-5">
                  A clean face helps, especially for lash and brow services, but
                  don&apos;t overthink it.
                </p>
                <p className="text-(--ink-soft) leading-relaxed">
                  The details for your service are just below.
                </p>
              </div>
              <FramedPhoto className="lg:order-1 aspect-4/3">
                <Image
                  src="/images/moxie-visit-neon.jpg"
                  alt="Pink neon sign reading “You’re like really pretty”"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </FramedPhoto>
            </div>
          </div>
        </section>

        {/* ── Before you arrive ─────────────────────────────────────────── */}
        <section className="info-band">
          <div className={container}>
            <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) mb-5">
              Before you arrive
            </p>
            <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance mb-5">
              A little prep goes a{" "}
              <em className="font-nyght-italic text-(--accent)">long way.</em>
            </h2>
            <p className="text-(--ink-soft) leading-relaxed max-w-[52ch] mb-10">
              Find your service. A few of these make a real difference to how
              your appointment goes.
            </p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
              {prepNotes.map(({ service, meta, items }) => (
                <div key={service} className="open-line">
                  <h3 className="font-nyght text-xl md:text-2xl leading-snug mb-2">
                    {service}
                  </h3>
                  <p className="text-[11px] tracking-[0.14em] uppercase text-(--accent-text) mb-3.5">
                    {meta}
                  </p>
                  <ul className="space-y-2">
                    {items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-2.5 text-sm text-(--ink-soft) text-pretty"
                      >
                        <span
                          className="mt-1.5 w-1 h-1 rounded-full bg-(--accent) shrink-0"
                          aria-hidden="true"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Journey steps, continued ──────────────────────────────────── */}
        <section className="py-6">
          <div className={container}>
            {/* Step 03 — During */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-14">
              <div>
                <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) mb-5">
                  03 · During
                </p>
                <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance mb-6">
                  Your time,{" "}
                  <em className="font-nyght-italic text-(--accent)">
                    your way.
                  </em>
                </h2>
                <p className="text-(--ink-soft) leading-relaxed mb-5">
                  Chat, rest quietly or play your own music or podcast.
                </p>
                <p className="text-(--ink-soft) leading-relaxed">
                  Your appointment runs however feels best to you.
                </p>
              </div>
              <FramedPhoto lean="right" className="aspect-4/3">
                <Image
                  src="/images/moxie-visit-vermeer.jpg"
                  alt="Framed Girl with a Pearl Earring print lettered “Don’t tell me what to do”"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </FramedPhoto>
            </div>
            {/* Step 04 — Aftercare */}
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center py-14">
              <div className="lg:order-2">
                <p className="font-nyght-bold text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) mb-5">
                  04 · Aftercare
                </p>
                <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance mb-6">
                  Aftercare{" "}
                  <em className="font-nyght-italic text-(--accent)">
                    matters.
                  </em>
                </h2>
                <p className="text-(--ink-soft) leading-relaxed mb-5">
                  We&apos;ll show you how to care for your lashes, brows or
                  permanent makeup, and we&apos;re happy to answer questions
                  after.
                </p>
                <p className="text-(--ink-soft) leading-relaxed">
                  Read the{" "}
                  <Link href="/aftercare" className={textLink}>
                    aftercare guide
                  </Link>
                  . Concerned about something?{" "}
                  <a href={siteConfig.contact.smsHref} className={textLink}>
                    Text us
                  </a>
                  .
                </p>
              </div>
              <FramedPhoto className="lg:order-1 aspect-4/3">
                <Image
                  src="/images/moxie-visit-plot.jpg"
                  alt="Framed print reading “Good for the plot” on patterned wallpaper"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </FramedPhoto>
            </div>
          </div>
        </section>

        {/* ── Change of plans ───────────────────────────────────────────── */}
        {/* The reverse colours of "Finding us" below, in the same layout */}
        <section className="py-16 bg-(--rose-gold-50) dark:bg-(--background) z-50 relative">
          <div className={container}>
            <div className="mb-12">
              <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--foreground) mb-4">
                Change of plans
              </p>
              <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance text-(--foreground) mb-3">
                If something{" "}
                <em className="font-nyght-italic text-(--accent)">
                  comes up.
                </em>
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-14">
              {planNotes.map(({ label, lead, accent, body }, i) => (
                <div key={label}>
                  <p className="font-nyght-bold text-[10px] tracking-[0.25em] uppercase text-(--foreground) mb-4">
                    0{i + 1} · {label}
                  </p>
                  <h3 className="font-nyght text-xl md:text-2xl text-(--foreground) mb-4 leading-snug">
                    {lead}{" "}
                    <em className="font-nyght-italic text-(--accent-text)">
                      {accent}
                    </em>
                  </h3>
                  <p className="text-sm text-(--foreground) leading-relaxed mb-3 text-pretty">
                    {body}
                  </p>
                  {i === 0 && (
                    <Link
                      href="/policies"
                      className="text-sm font-bold text-(--accent-text) hover:underline underline-offset-4"
                    >
                      All studio policies{" "}
                      <span className="inline-flex align-middle">
                        <DiagArrow size={13} />
                      </span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Arrival ───────────────────────────────────────────────────── */}
        <section className="py-16 bg-(--foreground) dark:bg-(--rose-gold-50) z-50 relative">
          <div className={container}>
            <div className="mb-12">
              <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--background) mb-4">
                Finding us
              </p>
              <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance text-(--background) mb-3">
                402 S Front{" "}
                <em className="font-nyght-italic text-(--rose-gold-300) dark:text-(--rose-gold-500)">
                  Street,
                </em>{" "}
                Rochester.
              </h2>
            </div>

            <div className="grid md:grid-cols-3 gap-8 lg:gap-14">
              {[
                {
                  num: "01",
                  heading: (
                    <span>
                      Look for the{" "}
                      <em className="font-nyght-italic text-(--rose-gold-300) dark:text-(--rose-gold-600)">
                        black door.
                      </em>
                    </span>
                  ),
                  body: "Front Street runs north-south through the village. We're at 402 S Front Street — look for the black door with the Moxie logo on the window.",
                  cta: {
                    label: "Get directions",
                    href: siteConfig.address.mapsHref,
                  },
                },
                {
                  num: "02",
                  heading: (
                    <span>
                      Parking is{" "}
                      <em className="font-nyght-italic text-(--rose-gold-300) dark:text-(--rose-gold-600)">
                        easy.
                      </em>
                    </span>
                  ),
                  body: "A complimentary parking lot is located directly in front of the studio, making your visit easy from the moment you arrive.",
                  cta: null,
                },
                {
                  num: "03",
                  heading: (
                    <span>
                      Just{" "}
                      <em className="font-nyght-italic text-(--rose-gold-300) dark:text-(--rose-gold-600)">
                        yourself.
                      </em>
                    </span>
                  ),
                  body: "Arriving with clean lashes or brows is always helpful, but not required. We'll have cold drinks, sweet treats, and everything you need for a relaxing appointment.",
                  cta: null,
                },
              ].map(({ num, heading, body, cta }) => (
                <div key={num}>
                  <p className="font-nyght-bold text-[10px] tracking-[0.25em] uppercase text-(--background) mb-4">
                    {num} ·{" "}
                    {num === "01"
                      ? "The door"
                      : num === "02"
                        ? "Parking"
                        : "What to bring"}
                  </p>
                  <h3 className="font-nyght text-xl md:text-2xl text-(--background) mb-4 leading-snug">
                    {heading}
                  </h3>
                  <p className="text-sm text-(--background) leading-relaxed mb-3 text-pretty">
                    {body}
                  </p>
                  {cta && (
                    <a
                      href={cta.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${cta.label} (opens in new tab)`}
                      className="text-sm font-bold text-(--rose-gold-300) dark:text-(--rose-gold-600) hover:underline underline-offset-4"
                    >
                      {cta.label}{" "}
                      <span className="inline-flex align-middle">
                        <DiagArrow size={13} />
                      </span>
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Booking CTA ───────────────────────────────────────────────── */}
        <Appointments context="visit" />
      </main>
    </>
  );
}
