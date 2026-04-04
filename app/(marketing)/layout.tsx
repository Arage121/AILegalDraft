import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Draft Creator | Contracts Made Simple",
  description:
    "AI-powered contract drafting, Aadhaar e-Sign, state-wise e-Stamping, and Remote Online Notarization — all in one execution-first platform built for Indian businesses.",
  keywords: [
    "contract drafting",
    "e-stamping",
    "Aadhaar e-sign",
    "digital contracts India",
    "notarization online",
    "legal tech India",
  ],
};

export default function MarketingLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable}`} suppressHydrationWarning>{children}</body>
    </html>
  );
}
