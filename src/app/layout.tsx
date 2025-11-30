import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

/* ============================================
   Feast Landing Page - Layout
   Premium font configuration for cinematic feel
   ============================================ */

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Feast - Your Food, Fully Managed",
  description: "An autonomous AI agent that keeps your kitchen stocked, plans your meals, and orders groceries before you even think about it.",
  keywords: ["AI", "groceries", "meal planning", "autonomous agent", "food management"],
  openGraph: {
    title: "Feast - Your Food, Fully Managed",
    description: "An autonomous AI agent that keeps your kitchen stocked, plans your meals, and orders groceries before you even think about it.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Subtle grain texture overlay for premium feel */}
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
