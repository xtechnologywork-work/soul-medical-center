import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "../../globals.css";
import "./admin.css";
import { bodoni } from "@/lib/fonts";

// Inter stands in for Apple's SF Pro on Windows and Android; Apple devices use their own system font first.
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Bookings | Soul Medical Center",
  robots: { index: false, follow: false },
  icons: { icon: "/icon.svg" },
};

export const viewport: Viewport = { themeColor: "#f5f5f7", width: "device-width", initialScale: 1 };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" className={`${bodoni.variable} ${inter.variable}`}>
      <body className="admin">{children}</body>
    </html>
  );
}
