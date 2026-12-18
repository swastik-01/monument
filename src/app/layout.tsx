import type { Metadata } from "next";
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { MonumentNav } from "@/components/layout/MonumentNav";
import { MonumentFooter } from "@/components/layout/MonumentFooter";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
});

export const metadata: Metadata = {
  title: {
    default: "MONUMENT · Institutional Treasury & Financial Clarity",
    template: "%s · MONUMENT",
  },
  description:
    "Financial clarity for a changing world. Unified treasury workbench, interactive 3D capital reserve modeling, compounding yield simulator, and transparent pricing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-parchment text-navy antialiased">
        <SmoothScrollProvider>
          <MonumentNav />
          <main className="flex-1">{children}</main>
          <MonumentFooter />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
