import type { Metadata, Viewport } from "next";
import { site } from "@/config/site";
import { fontVariables } from "../../../fonts";
import "../../../globals.css";

/** The sample shop has its own page frame (no Bazaar Online header). */
export const metadata: Metadata = {
  title: `Sample website: ${site.demoShop.name} (demo shop) | ${site.name}`,
  description: `A sample order-ahead website for a made-up sweet and farsan shop, made by ${site.name}. Orders and payments are not real.`,
  robots: { index: false, follow: true },
};

export const viewport: Viewport = { themeColor: "#4c0f1c" };

export default function DemoShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
