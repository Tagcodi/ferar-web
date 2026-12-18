import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const jakarta = localFont({
  src: "./PlusJakartaSans.ttf",
  weight: "200 800",
  variable: "--font-jakarta",
});

const ethiopic = Noto_Sans_Ethiopic({
  subsets: ["ethiopic"],
  weight: ["400", "500", "600"],
  variable: "--font-noto-ethiopic",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Tolo | Delivery across Addis Ababa, fast", template: "%s | Tolo" },
  description: SITE_DESCRIPTION,
  applicationName: "Tolo",
  keywords: ["delivery Addis Ababa", "courier Addis Ababa", "same day delivery Ethiopia", "package delivery", "Tolo", "ቶሎ"],
  alternates: { canonical: "/" },
  openGraph: { siteName: "Tolo", locale: "en_ET", type: "website", url: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${ethiopic.variable} h-full`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
