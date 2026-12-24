import type { Metadata } from "next";
import Image from "next/image";
import Appointments from "@/components/appointments";
import Breadcrumbs from "@/components/breadcrumbs";
import PageIntro from "@/components/page-intro";
import FramedPhoto from "@/components/framed-photo";
import StudioFilmstrip from "@/components/studio-filmstrip";
import { containerClass } from "@/lib/layout";

export const metadata: Metadata = {
  title: "Our Story | Moxie Beauty Studio",
  description:
    "Meet Jackie and learn the story behind Moxie Beauty Studio — a one-chair lash and brow studio in Rochester, WI where artistry meets individuality.",
  openGraph: {
    type: "website",
    url: "https://moxiebeautystudiowi.com/about",
    title: "Our Story | Moxie Beauty Studio",
    description:
      "Meet Jackie and the story behind Moxie Beauty Studio — a one-chair lash and brow studio in Rochester, WI.",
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
    title: "Our Story | Moxie Beauty Studio",
    description: "Meet Jackie and the story behind Moxie Beauty Studio.",
    images: ["/images/hero-img.jpg"],
  },
};

/* ── Page ──────────────────────────────────────────────────────────────── */

export default function AboutPage() {
  const container = containerClass;

  return (
    <>
      <main>
        {/* ── Page hero ─────────────────────────────────────────────────── */}
        <section className="info-band hero-band">
          <div className={container}>
            <Breadcrumbs page="Our Story" href="/about" />

            <PageIntro
              title={
                <>
                  More than
                  <br />
                  <em className="font-nyght-italic text-(--accent)">beauty.</em>
                </>
              }
              lead={
                <>
                  Moxie was built on the belief that beauty services should feel
                  personal, with every service shaped around the client in the chair,
                  not a template.
                </>
              }
              facts={[
                { k: "Founded", v: "2021" },
                {
                  k: "Appointments",
                  v: (
                    <span>
                      One-on-one,{" "}
                      <em className="font-nyght-italic text-(--accent-text)">
                        always
                      </em>
                    </span>
                  ),
                },
                { k: "Specialty", v: "Lashes & Brows" },
                {
                  k: "Reviews",
                  v: (
                    <span>
                      5<em className="font-nyght-italic text-(--accent-text)">★</em> on Google
                    </span>
                  ),
                },
              ]}
            />
          </div>
        </section>

        {/* ── Founder ───────────────────────────────────────────────────── */}
        <section className="py-20">
          <div className={container}>
            <div className="grid md:grid-cols-[260px_1fr] lg:grid-cols-[340px_minmax(0,42rem)] lg:justify-center gap-8 md:gap-x-12 md:gap-y-12 lg:gap-x-16 xl:gap-x-24 lg:gap-y-8">
              {/* Portrait — spans both text rows on desktop */}
              <figure className="w-full max-w-85 lg:row-span-2 lg:self-center">
                <FramedPhoto className="w-full max-w-85 h-100 md:h-85 lg:h-100">
                  <Image
                    src="/images/jackie-profile.jpg"
                    alt="Jackie Schult, founder of Moxie Beauty Studio"
                    width={680}
                    height={900}
                    className="w-full h-full object-cover object-top"
                    sizes="340px"
                    priority
                  />
                </FramedPhoto>
                <figcaption className="mt-6">
                  <p className="font-nyght text-3xl text-(--foreground)">
                    Jackie
                    <em className="font-nyght-italic text-(--accent)">.</em>
                  </p>
                  <p className="text-[11px] tracking-[0.2em] uppercase text-(--ink-mute) mt-1">
                    Founder &amp; lead artist
                  </p>
                </figcaption>
              </figure>

              {/* Eyebrow + Heading — beside image on tablet+, above body on desktop */}
              <div className="md:self-center lg:self-end">
                <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-6">
                  The founder
                </p>
                <h2 className="font-nyght text-4xl xl:text-5xl leading-tight text-balance">
                  Built from a love of beauty&nbsp;— and a need to do it{" "}
                  <em className="font-nyght-italic text-(--accent)">right.</em>
                </h2>
              </div>

              {/* Body — full width on tablet, right column on desktop */}
              <div className="md:col-span-2 lg:col-span-1 lg:col-start-2 lg:self-start max-w-2xl">
                <p className="font-nyght text-2xl text-(--foreground) mb-5 leading-snug">
                  Jackie has always loved helping women feel confident.
                </p>
                <p className="text-lg text-(--ink-soft) leading-relaxed">
                  Lash extensions were her first step, and once she started, she
                  couldn&apos;t stop. She trained at The Beauty Room in Eau
                  Claire, added specialty brow training in Chicago, and built
                  Moxie into a studio where the atmosphere gets as much thought
                  as the services. Off the clock, she&apos;s a wife and mom to
                  three pretty rad kids. She loves small-town Rochester and is
                  rarely without an ice-cold Diet Coke.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Pull quote ────────────────────────────────────────────────── */}
        <section
          className="py-20 bg-(--foreground) dark:bg-(--rose-gold-50) text-(--background) text-center z-50 relative"
          aria-label="Jackie on the Moxie philosophy"
        >
          <div className={container}>
            <blockquote className="font-nyght-italic text-[clamp(28px,3.2vw,44px)] text-(--background) leading-snug max-w-[21em] mx-auto text-balance">
              While beautiful results matter, what matters most is how clients
              feel while they&apos;re{" "}
              <em className="text-(--rose-gold-300) dark:text-(--rose-gold-500)">
                here.
              </em>
            </blockquote>
            <p className="mt-7 text-[11px] tracking-[0.25em] uppercase">
              Jackie · the Moxie philosophy
            </p>
          </div>
        </section>

        {/* ── Principles ────────────────────────────────────────────────── */}
        <section className="py-20">
          <div className={container}>
            <div className="mb-10">
              <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-4">
                Principles
              </p>
              <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
                Four{" "}
                <em className="font-nyght-italic text-(--accent)">things</em> we
                hold to.
              </h2>
              <p className="text-(--ink-soft) leading-relaxed mt-4">
                Confidence looks different on everyone.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-x-12 gap-y-10">
              {[
                {
                  heading: (
                    <span>
                      Personalized{" "}
                      <em className="font-nyght-italic text-(--accent)">
                        attention.
                      </em>
                    </span>
                  ),
                  body: "No rushing. Every service gets care and close attention, so it always feels personal.",
                },
                {
                  heading: (
                    <span>
                      Beauty is never{" "}
                      <em className="font-nyght-italic text-(--accent)">
                        one-size-fits-all.
                      </em>
                    </span>
                  ),
                  body: "No two clients are the same. Each lash set and brow service is fitted to your features, lifestyle and goals.",
                },
                {
                  heading: (
                    <span>
                      Every detail is{" "}
                      <em className="font-nyght-italic text-(--accent)">
                        intentional.
                      </em>
                    </span>
                  ),
                  body: "From cold drinks in the mini fridge to the little touches around the studio, it’s all chosen so you feel welcome.",
                },
                {
                  heading: (
                    <span>
                      Confidence doesn&apos;t end at{" "}
                      <em className="font-nyght-italic text-(--accent)">
                        checkout.
                      </em>
                    </span>
                    // cSpell:ignore doesn
                  ),
                  body: "We send you home knowing how to look after your results, and we’re here if you have questions.",
                },
              ].map(({ heading, body }) => (
                <div key={body} className="open-line">
                  <h3 className="font-nyght text-xl md:text-2xl text-(--foreground) mb-3 leading-snug">
                    {heading}
                  </h3>
                  <p className="text-base text-(--ink-soft) leading-relaxed">
                    {body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Studio mosaic ─────────────────────────────────────────────── */}
        <section className="py-20">
          <div className={container}>
            <div className="grid lg:grid-cols-[1fr_540px] justify-between gap-16 mb-12">
              <div>
                <p className="font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-4">
                  The space
                </p>
                <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
                  A space designed with{" "}
                  <em className="font-nyght-italic text-(--accent)">
                    intention.
                  </em>
                </h2>
              </div>
              <p className="text-(--ink-soft) lg:pt-12 lg:self-end leading-relaxed">
                Moxie was designed to feel like a breath of fresh air, a calm
                and comfortable room with d&eacute;cor and little touches
                clients have come to love.
              </p>
            </div>
          </div>

          <StudioFilmstrip
            ariaLabel="Studio photo gallery"
            images={[
              {
                src: "/images/moxie-about-lobby.jpg",
                alt: "Lounge with a black velvet sofa, a palm and a gold coffee table",
                width: 600,
                height: 800,
              },
              {
                src: "/images/moxie-home-room-two.jpg",
                alt: "Treatment room with white flowers hanging over the bed",
                width: 600,
                height: 800,
              },
              {
                src: "/images/moxie-about-room-one.jpg",
                alt: "A lash appointment under the Moxie logo, beside a pink neon sign",
                width: 800,
                height: 800,
              },
              {
                src: "/images/moxie-about-posters.jpg",
                alt: "Three gold-framed drawings of women in sunglasses above a shelf",
                width: 800,
                height: 800,
              },
              // { src: "/images/rooms.jpg", alt: "The Moxie studio interior", width: 600, height: 800 },
            ]}
          />
        </section>

        {/* ── Booking CTA ───────────────────────────────────────────────── */}
        <Appointments context="about" />
      </main>
    </>
  );
}
