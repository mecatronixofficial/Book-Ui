/**
 * Central Telegram helper for the whole site.
 * Every enquiry — hero CTA, a topic card, a service card, or a page click —
 * funnels through here so the destination link only ever lives in one place.
 */

export const TELEGRAM_URL = "https://t.me/Rize247";

/** Open the Telegram chat in a new tab. */
export const openTelegram = () => {
  window.open(TELEGRAM_URL, "_blank", "noopener,noreferrer");
};
