import { Baloo_2, Baloo_Bhaijaan_2, Gulzar, Mukta } from "next/font/google";

/** Display face (Latin). */
export const baloo = Baloo_2({ variable: "--font-baloo", subsets: ["latin"], weight: ["600", "700", "800"], display: "swap" });
/** Body face, Latin + Devanagari. */
export const mukta = Mukta({ variable: "--font-mukta", subsets: ["latin"], weight: ["400", "500", "600"], display: "swap" });
/** Devanagari cuts of the same two faces for the Hindi page. Not preloaded, so other pages never fetch them. */
export const balooDeva = Baloo_2({ variable: "--font-baloo-deva", subsets: ["devanagari"], weight: ["600", "700", "800"], display: "swap", preload: false });
export const muktaDeva = Mukta({ variable: "--font-mukta-deva", subsets: ["devanagari"], weight: ["400", "500", "600"], display: "swap", preload: false });
/** Nastaliq for Urdu. Not preloaded: the English pages only use it for one word. */
export const gulzar = Gulzar({ variable: "--font-gulzar", subsets: ["arabic"], weight: "400", display: "swap", preload: false });
/** Arabic sibling of Baloo 2, so the Arabic page keeps the same rounded voice. */
export const bhaijaan = Baloo_Bhaijaan_2({
  variable: "--font-bhaijaan",
  subsets: ["arabic"],
  weight: ["500", "700", "800"],
  display: "swap",
  preload: false,
});

export const fontVars = [baloo, mukta, balooDeva, muktaDeva, gulzar, bhaijaan].map((f) => f.variable).join(" ");
