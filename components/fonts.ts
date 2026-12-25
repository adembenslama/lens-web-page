import { Archivo, Mona_Sans } from "next/font/google";

export const sans = Mona_Sans({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--font-sans", display: "swap" });
/** Taswirty's own typeface, used only where the product speaks */
export const taswirty = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-taswirty", display: "swap", preload: false });
