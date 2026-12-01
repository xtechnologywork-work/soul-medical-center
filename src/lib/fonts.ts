import { Amiri, Bodoni_Moda, IBM_Plex_Sans_Arabic, Jost } from "next/font/google";

// Variable fonts: one file per family covers every weight used.
export const bodoni = Bodoni_Moda({ subsets: ["latin"], display: "swap", variable: "--font-bodoni" });
export const jost = Jost({ subsets: ["latin"], display: "swap", variable: "--font-jost" });

export const amiri = Amiri({ subsets: ["arabic"], weight: ["400"], display: "swap", variable: "--font-amiri" });
export const plexArabic = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500"], display: "swap", variable: "--font-plex-ar" });
