/** Non-breaking spaces where French typography needs them, so "3 000" or "Bizerte :" never splits across lines. */
export const french = (text: string) =>
  text.replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0").replace(/ (?=[:;!?»])/g, "\u00a0").replace(/« /g, "«\u00a0");

export function frenchDeep<T>(value: T): T {
  if (typeof value === "string") return french(value) as T;
  if (Array.isArray(value)) return value.map(frenchDeep) as T;
  if (value && typeof value === "object") return Object.fromEntries(Object.entries(value).map(([key, inner]) => [key, frenchDeep(inner)])) as T;
  return value;
}
