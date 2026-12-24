import type { ReactNode } from "react";

export interface PageFact {
  k: string;
  v: ReactNode;
}

interface PageIntroProps {
  title: ReactNode;
  lead: ReactNode;
  /** Exactly four: the grid's crossed lines assume two rows of two. */
  facts: [PageFact, PageFact, PageFact, PageFact];
}

/** Page header: title and lead on the left, four facts around a star. */
export default function PageIntro({ title, lead, facts }: PageIntroProps) {
  return (
    <div className="grid lg:grid-cols-[1.15fr_1fr] gap-11 xl:gap-20 items-end">
      <div>
        <h1 className="font-nyght text-[min(3.75rem,16vw)] xl:text-7xl leading-[0.95] tracking-[-0.02em]">
          {title}
        </h1>
        <p className="mt-6 lg:mt-7 max-w-[48ch] text-lg text-(--ink-soft) leading-relaxed text-balance">
          {lead}
        </p>
      </div>

      <div className="fact-cross">
        <dl>
          {facts.map(({ k, v }) => (
            <div key={k}>
              <dt className="text-[10px] tracking-[0.3em] uppercase text-(--ink-mute) font-medium mb-1">
                {k}
              </dt>
              <dd className="font-nyght text-[19px] md:text-[22px] leading-snug text-(--foreground)">
                {v}
              </dd>
            </div>
          ))}
        </dl>
        <svg
          className="fact-cross-star"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 0C13 7.5 16.5 11 24 12C16.5 13 13 16.5 12 24C11 16.5 7.5 13 0 12C7.5 11 11 7.5 12 0Z" />
        </svg>
      </div>
    </div>
  );
}
