export interface CardPrice {
  /** True for a starting price, so the card can set "from" apart */
  from: boolean;
  value: string;
}

const FLAT_PRICES = ["Complimentary", "Ask us"];

/** Split a service card's meta list into its headline price and the rest. */
export function splitCardMeta(meta: string[]): {
  price: CardPrice | null;
  details: string[];
} {
  const [first, ...rest] = meta;

  if (first?.startsWith("From ")) {
    return {
      price: { from: true, value: first.slice("From ".length) },
      details: rest,
    };
  }

  if (first && FLAT_PRICES.includes(first)) {
    return { price: { from: false, value: first }, details: rest };
  }

  return { price: null, details: meta };
}
