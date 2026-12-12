import type { Metadata, Viewport } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { LangProvider } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Furniture Street, Manali | Concept website",
  description:
    "Concept website for Furniture Street, a furniture showroom in Manali, Chennai: beds, sofa sets, sofa beds, beros and dressing tables.",
  // Concept build: not the shop's official site, so keep it out of search.
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export const viewport: Viewport = {
  themeColor: "#fbfbfd",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body>
        <MotionProvider>
          <LangProvider>{children}</LangProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
