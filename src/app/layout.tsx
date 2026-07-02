import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { site } from "@/lib/data";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "AutoFix OnSite | Mobile Auto Body Repair Orange County",
    template: "%s | AutoFix OnSite",
  },
  description:
    "Premium mobile auto body repair for Orange County, Los Angeles County, and the Inland Empire. Bumper, scratch, paint chip, PDR, and lease return repair since 1991.",
  keywords: [
    "Mobile Auto Body Repair Orange County",
    "Bumper Repair Orange County",
    "Scratch Repair Orange County",
    "Paintless Dent Repair California",
    "Mobile Paint Repair Near Me",
    "Auto Body Repair Irvine",
    "Auto Body Repair Anaheim",
    "Auto Body Repair Long Beach",
    "Paint Chip Repair Huntington Beach",
  ],
  alternates: {
    canonical: site.url,
  },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: "AutoFix OnSite | Mobile Auto Body Repair Orange County",
    description:
      "Free photo estimates, mobile repair convenience, and dealer-level cosmetic restoration for Southern California drivers.",
    images: [{ url: "/images/autofixtransparent.png", width: 1219, height: 488, alt: "AutoFix OnSite logo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AutoFix OnSite | Mobile Auto Body Repair Orange County",
    description: "Mobile bumper, scratch, paint, chip, and minor cosmetic repair since 1991.",
    images: ["/images/autofixtransparent.png"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f8fafc",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
