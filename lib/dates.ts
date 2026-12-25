import type { Locale } from "./types";

const at = (iso: string) => new Date(`${iso}T12:00:00Z`);
const part = (iso: string, locale: Locale, options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat(locale === "fr" ? "fr-FR" : "en-GB", { timeZone: "UTC", ...options }).format(at(iso)).replace(/^1 (?=\p{L})/u, locale === "fr" ? "1er " : "1 ");

export const day = (iso: string) => String(Number(iso.slice(8)));
export const month = (iso: string, locale: Locale) => part(iso, locale, { month: "long" });
export const year = (iso: string) => iso.slice(0, 4);
export const fullDate = (iso: string, locale: Locale) => part(iso, locale, { day: "numeric", month: "long", year: "numeric" });

/** What follows the first day of a longer event: "jusqu’au 15 novembre", "until 15 November". */
export const until = (iso: string, locale: Locale) => `${locale === "fr" ? "jusqu’au" : "until"} ${part(iso, locale, { day: "numeric", month: "long" })}`;
