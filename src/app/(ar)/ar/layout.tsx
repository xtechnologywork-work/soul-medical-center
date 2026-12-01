import "../../globals.css";
import { amiri, bodoni, jost, plexArabic } from "@/lib/fonts";
import { buildMetadata } from "@/lib/metadata";

export { viewport } from "@/lib/metadata";
export const metadata = buildMetadata("ar");

export default function ArabicRootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" className={`${bodoni.variable} ${jost.variable} ${amiri.variable} ${plexArabic.variable}`}>
      <body>{children}</body>
    </html>
  );
}
