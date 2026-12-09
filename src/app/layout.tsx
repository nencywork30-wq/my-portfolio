import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const title = `${profile.name} | UI & Frontend Developer`;
const description = `Explore ${profile.name}’s portfolio of React and Next.js work, including SaaS dashboards, reusable UI libraries and responsive web interfaces.`;
const site = getSiteUrl();
const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: site ?? new URL("http://localhost:3000"),
  title,
  description,
  alternates: site ? { canonical: "/" } : undefined,
  verification: googleVerification ? { google: googleVerification } : undefined,
  openGraph: {
    type: "website",
    title,
    description,
    siteName: profile.name,
    url: site?.href,
  },
  twitter: { card: "summary_large_image", title, description },
};

interface RootLayoutProps { children: ReactNode }

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-background font-sans text-foreground antialiased">{children}</body>
    </html>
  );
}
