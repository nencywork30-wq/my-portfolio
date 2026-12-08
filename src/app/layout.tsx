import type { Metadata } from "next";
import { Inter } from "next/font/google";
import type { ReactNode } from "react";
import { profile } from "@/data/portfolio";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const title = `${profile.name} | ${profile.role}`;
const description = `${profile.name} is a UI and frontend developer building fast, responsive, accessible web applications with React, Next.js, TypeScript and Tailwind CSS.`;
const site = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: site ?? new URL("http://localhost:3000"),
  title,
  description,
  alternates: site ? { canonical: "/" } : undefined,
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
