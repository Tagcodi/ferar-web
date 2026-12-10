import type { Metadata } from "next";
import localFont from "next/font/local";
import { Noto_Sans_Ethiopic } from "next/font/google";
import "./globals.css";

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
  title: "Tolo — Anything, across Addis. Fast.",
  description:
    "Send packages, food, groceries and documents across Addis Ababa, and follow your Tolo rider live on the map.",
  openGraph: {
    title: "Tolo — Anything, across Addis. Fast.",
    description: "On-demand delivery across Addis Ababa with live rider tracking.",
    type: "website",
  },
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
