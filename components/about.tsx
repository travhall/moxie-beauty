// components/about.tsx
import Image from "next/image";
import Button from "@/components/button";
import FramedPhoto from "@/components/framed-photo";
import homeImageOne from "@/public/images/jackie-profile.jpg";
import homeImageTwo from "@/public/images/moxie-home-room-one.jpg";
import homeImageThree from "@/public/images/moxie-home-room-two.jpg";

export default function About() {
  return (
    <section
      id="About"
      tabIndex={-1}
      aria-label="About section"
      className="py-32 lg:py-40 rule-fade border-t border-(--line-soft)"
    >
      <div className="max-w-335 mx-auto px-10 max-[720px]:px-5.5">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 xl:gap-18 items-center">
          {/* ── Petals ─────────────────────────────────────────────────── */}
          <div className="petals">
            <FramedPhoto className="petals-jackie">
              <Image
                src={homeImageOne}
                alt="Jackie Schult, founder of Moxie Beauty Studio"
                fill
                className="object-cover"
                sizes="(max-width: 720px) 80vw, 480px"
              />
            </FramedPhoto>
            <FramedPhoto lean="right" className="petals-logo">
              <Image
                src={homeImageTwo}
                alt="Interior of one of Moxie Beauty Studio's treatment rooms"
                fill
                className="object-cover"
                sizes="(max-width: 720px) 45vw, 260px"
              />
            </FramedPhoto>
            <FramedPhoto className="petals-blooms">
              <Image
                src={homeImageThree}
                alt="Interior of another one of Moxie Beauty Studio's treatment rooms"
                fill
                className="object-cover"
                sizes="(max-width: 720px) 60vw, 380px"
              />
            </FramedPhoto>
          </div>

          {/* ── Body ───────────────────────────────────────────────────── */}
          <div>
            <p className="flex items-center gap-3 font-nyght-bold text-[11px] tracking-[0.32em] uppercase text-(--ink-mute) mb-5">
              <span
                className="inline-block w-1.25 h-1.25 rounded-full bg-(--accent) shrink-0"
                aria-hidden="true"
              />
              About the studio
            </p>

            <h2 className="font-nyght text-4xl md:text-5xl leading-tight text-balance">
              Meet{" "}
              <em className="font-nyght-italic text-(--accent)">Jackie.</em>
            </h2>

            <p className="text-[17px] leading-relaxed text-(--ink-soft) mt-6 mb-4">
              Jackie Schult started with lash extensions and couldn&apos;t stop
              learning. She has trained in Eau Claire and Chicago, and founded
              Moxie in 2021.
            </p>

            <p className="text-[17px] leading-relaxed text-(--ink-soft)">
              Here, how you feel matters as much as the result, from the scent
              in the room to the pace of your appointment.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 sm:gap-6 mt-10 pt-7 rule-fade border-t border-(--line)">
              <div>
                <div className="font-nyght text-[30px] sm:text-[40px] leading-none whitespace-nowrap text-(--foreground)">
                  Est.{" "}
                  <span className="font-nyght-italic text-(--accent)">
                    &#8217;21
                  </span>
                </div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-(--ink-mute) mt-2">
                  Rochester, WI
                </div>
              </div>
              <div>
                <div className="font-nyght text-[30px] sm:text-[40px] leading-none whitespace-nowrap text-(--foreground)">
                  1-on-1
                </div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-(--ink-mute) mt-2">
                  Every visit
                </div>
              </div>
              <div>
                <div className="font-nyght text-[30px] sm:text-[40px] leading-none text-(--foreground)">
                  5
                  <span className="font-nyght-italic text-[0.8em] text-(--accent)">
                    ★
                  </span>
                </div>
                <div className="text-[11px] tracking-[0.2em] uppercase text-(--ink-mute) mt-2">
                  On Google
                </div>
              </div>
            </div>

            <div className="mt-9">
              <Button variant="outline" href="/about" showArrow>
                The Moxie Story
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
