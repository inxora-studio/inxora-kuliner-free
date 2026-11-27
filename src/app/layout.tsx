import type { ReactNode } from "react";
import localFont from "next/font/local";
import { siteMetadata } from "@/lib/metadata";
import { siteConfig } from "@/config/site";
import { MotionEnhancements } from "@/components/ui/motion-enhancements";
import "./globals.css";
import "./sections.css";
import "./motion.css";

export const metadata = siteMetadata;

const displayFont = localFont({
  src: "../../public/fonts/bricolage-grotesque-latin.woff2",
  variable: "--font-display",
  weight: "400 800",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={siteConfig.locale} className={displayFont.variable}>
      <body>
        <a className="skip-link" href="#main-content">
          Lewati ke konten
        </a>
        {children}
        <MotionEnhancements />
      </body>
    </html>
  );
}
