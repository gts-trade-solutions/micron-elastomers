/**
 * Tiny pub/sub bridge between a product card's "Get Quote" button and the
 * contact form, so neither component has to know about the other and the page
 * itself can stay a server component.
 */

export const QUOTE_EVENT = "micron:quote-request";

export type QuoteRequest = { category: string };

/** Message pre-filled into the enquiry form's description field. */
export function quoteMessage(category: string): string {
  return `I am interested in ${category}. Please send me a quote with specifications and pricing.`;
}

/** Fired by product cards. */
export function requestQuote(category: string): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<QuoteRequest>(QUOTE_EVENT, { detail: { category } }),
  );
}

/** Subscribed to by the contact form. Returns an unsubscribe function. */
export function onQuoteRequest(
  handler: (request: QuoteRequest) => void,
): () => void {
  const listener = (event: Event) => {
    handler((event as CustomEvent<QuoteRequest>).detail);
  };
  window.addEventListener(QUOTE_EVENT, listener);
  return () => window.removeEventListener(QUOTE_EVENT, listener);
}
