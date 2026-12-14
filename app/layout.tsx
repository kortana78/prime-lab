import type { Metadata } from "next";
import "katex/dist/katex.min.css";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "PRIME LAB · Beyond Prime Searching. Towards Mathematical Certainty.",
    template: "%s · PRIME LAB",
  },
  description:
    "An independent mathematical research laboratory working on low-complexity primality testing and structural prime generation.",
  keywords: [
    "primality testing",
    "prime generation",
    "number theory",
    "computational mathematics",
    "cryptographic mathematics",
  ],
  authors: [{ name: "PRIME LAB" }],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-paper antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
