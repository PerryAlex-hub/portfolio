import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { Contact } from "@/components/layout/Contact";
import { Navbar } from "@/components/layout/Navbar";
import { Machine } from "@/components/machine/Machine";
import { Curtain } from "@/components/motion/Curtain";
import { Reveals } from "@/components/motion/Reveals";
import { profile } from "@/content/profile";
import "./globals.css";

const sans = Archivo({
  variable: "--font-text",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: { default: profile.name, template: `%s | ${profile.name}` },
  description: "Full-stack engineer who designs, builds and launches products for web, mobile and desktop.",
};

export const viewport: Viewport = { themeColor: "#151517" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={sans.variable} data-scroll-behavior="smooth">
      <body>
        <Machine />
        <Navbar />
        <main>{children}</main>
        <Contact />
        <Curtain />
        <Reveals />
        <Analytics />
      </body>
    </html>
  );
}
