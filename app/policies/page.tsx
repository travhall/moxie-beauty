import type { Metadata } from "next";
import Appointments from "@/components/appointments";
import Breadcrumbs from "@/components/breadcrumbs";
import Button from "@/components/button";
import DownloadIcon from "@/components/icons/DownloadIcon";
import { containerClass } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Studio Policies | Moxie Beauty Studio",
  description:
    "Moxie Beauty Studio's client policies — cancellations, late arrivals, lash fill requirements, refunds, and more. Clear, fair, and straightforward.",
  openGraph: {
    type: "website",
    url: "https://moxiebeautystudiowi.com/policies",
    title: "Studio Policies | Moxie Beauty Studio",
    description:
      "Client policies for Moxie Beauty Studio — cancellations, no-shows, lash fills, and more.",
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
    title: "Studio Policies | Moxie Beauty Studio",
    description: "Client policies for Moxie Beauty Studio.",
    images: ["/images/hero-img.jpg"],
  },
};

const policies = [
  {
    num: "01",
    heading: "Cancellations",
    body: "A minimum of 24 hours' notice is required to cancel or reschedule. Cancellations made with less than 24 hours' notice are charged 50% of the scheduled service fee to the card on file. One courtesy exception may be granted for a genuine emergency — just communicate with us as soon as you can.",
  },
  {
    num: "02",
    heading: "No-Shows",
    body: "Appointments missed without any notice may be charged 100% of the scheduled service fee to the card on file.",
  },
  {
    num: "03",
    heading: "Late Arrivals",
    body: "Appointments begin promptly as scheduled so every guest gets the full experience they deserve. If you arrive late, your service may be shortened to stay on schedule — full service fees still apply. Clients arriving 15 or more minutes late may be asked to reschedule and may be subject to the applicable cancellation fee.",
  },
  {
    num: "04",
    heading: "Lash Fill Policy",
    body: "Fill appointments are for maintaining existing extensions and require sufficient retention at the time of service. If you arrive with too few lashes remaining, the appointment may be adjusted to a full set price — or rescheduled if there isn't adequate time. Not sure if you have enough? Text us a photo before you come in.",
  },
  {
    num: "05",
    heading: "Maintenance Requirement",
    body: "To maintain lash health and proper balance, significantly grown-out extensions may need to be removed during fill appointments. Additional time or pricing may apply when corrective work is needed.",
  },
  {
    num: "06",
    heading: "Foreign Fill Policy",
    body: "Lash work performed by another artist is considered a foreign fill. Because products, techniques, and application quality vary between artists, foreign fills require additional assessment and aren't guaranteed to be accepted as a standard fill. They may be subject to an additional fee. If the existing work doesn't meet the standard needed to safely perform a fill, a removal and new set may be recommended.",
  },
  {
    num: "07",
    heading: "Refunds & Returns",
    body: "Due to the customized nature of lash and brow services, all services are non-refundable — what you're paying for is skill and time. If you experience significant lash loss (20 or more extensions) within 24 hours of your appointment, contact us promptly with photos and a complimentary 30-minute touch-up may be offered. Products are also non-returnable.",
  },
  {
    num: "08",
    heading: "Payments",
    body: "Cash and credit card are accepted. A credit card is required to hold your appointment. Cancellation and no-show fees are charged to the card on file.",
  },
  {
    num: "09",
    heading: "Children",
    body: "To ensure the safety of children and the enjoyment of all clients, we ask that parents or guardians make other arrangements for children while receiving services.",
  },
  {
    num: "10",
    heading: "Pricing",
    body: "Prices are subject to change at any time.",
  },
];

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function PoliciesPage() {
  const container = containerClass;

  return (
    <>
      <main>
        {/* ── Intro and policies list ───────────────────────────────────── */}
        {/* --below is the colour of the closing note, so the sweep meets it. */}
        <section className="info-band hero-band hero-band-meets [--below:var(--foreground)] dark:[--below:var(--rose-gold-50)]">
          <div className={container}>
            <div className="grid gap-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-18">
              {/* Stays put on wide screens while the list scrolls. The offset
                  is where the column already sits under the header, so it
                  never jumps. */}
              <div className="lg:sticky lg:top-[141px] lg:self-start">
                <Breadcrumbs page="Studio Policies" href="/policies" />
                <h1 className="font-nyght text-6xl lg:text-7xl leading-[0.95] tracking-[-0.02em] mb-5">
                  Let&apos;s agree
                  <br />
                  to{" "}
                  <em className="font-nyght-italic text-(--accent)">agree.</em>
                </h1>
                <p className="text-lg text-(--ink-soft) leading-relaxed max-w-[42ch] mb-6 text-pretty">
                  A few simple agreements so every appointment runs smoothly and
                  everyone&apos;s time is respected.
                </p>
                <Button
                  href="/moxie_policies.pdf"
                  download="Moxie_Beauty_Studio_Client_Policies.pdf"
                  variant="outline"
                  icon={<DownloadIcon />}
                >
                  Download &amp; Sign
                </Button>
              </div>

              {/* Top padding lines the first heading up with the title's
                  second line. */}
              <div className="lg:pt-[130px]">
                {policies.map(({ num, heading, body }) => (
                  <div
                    key={num}
                    className="grid gap-2.5 py-9 first:pt-0 border-t border-(--line-soft) first:border-t-0 min-[721px]:grid-cols-[56px_minmax(0,1fr)] min-[721px]:gap-4"
                  >
                    <span className="font-nyght-bold text-[11px] tracking-[0.3em] uppercase text-(--ink-mute) pt-2">
                      {num}
                    </span>
                    <div>
                      <h2 className="font-nyght text-2xl md:text-3xl text-(--foreground) mb-3">
                        {heading}
                      </h2>
                      <p className="text-(--ink-soft) leading-relaxed max-w-[64ch]">
                        {body}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Closing note ──────────────────────────────────────────────── */}
        <section className="py-16 bg-(--foreground) dark:bg-(--rose-gold-50) z-50 relative">
          <div className={container}>
            <div className="max-w-2xl">
              <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--background) mb-4">
                A note from Jackie
              </p>
              <p className="font-nyght text-3xl lg:text-4xl text-(--background) leading-snug mb-6 text-balance">
                Creating beautiful results is rewarding. Building relationships
                with the people who trust me is what makes me truly{" "}
                <em className="font-nyght-italic text-(--rose-gold-300) dark:text-(--rose-gold-500)">
                  love
                </em>{" "}
                what I do.
              </p>
              <p className="text-(--background) leading-relaxed lg:text-balance">
                Beautiful experiences begin with mutual respect. Thank you for
                taking the time to review our policies.
              </p>
            </div>
          </div>
        </section>

        {/* ── Booking CTA ───────────────────────────────────────────────── */}
        <Appointments context="visit" />
      </main>
    </>
  );
}
