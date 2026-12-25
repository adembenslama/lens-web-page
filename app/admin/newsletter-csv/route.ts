import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { allSubscribers } from "@/lib/subscribers";

/** A cell starting with = + - or @ would run as a formula when the file opens in a spreadsheet. */
const cell = (value: string) => `"${(/^[=+\-@\t\r]/.test(value) ? `'${value}` : value).replace(/"/g, '""')}"`;

const day = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Tunis", year: "numeric", month: "2-digit", day: "2-digit" });

/** Mailing tools expect commas. Excel set to French only splits columns on semicolons. */
export async function GET(request: Request) {
  if (!(await isAdmin())) redirect("/admin/login");
  const separator = new URL(request.url).searchParams.get("pour") === "excel" ? ";" : ",";
  const rows = (await allSubscribers()).map((one) => [one.email, one.locale, day.format(one.createdAt)]);
  const csv = [["email", "langue", "inscription"], ...rows].map((row) => row.map(cell).join(separator)).join("\r\n");
  return new Response(`\uFEFF${csv}\r\n`, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": 'attachment; filename="newsletter-lens-production.csv"',
      "Cache-Control": "private, no-store",
    },
  });
}
