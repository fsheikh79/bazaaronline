import type { Metadata, Viewport } from "next";
import { FloatingWhatsapp } from "@/components/FloatingWhatsapp";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { TopBar } from "@/components/TopBar";
import { site } from "@/config/site";
import { fontVariables } from "../fonts";
import "../globals.css";

export const metadata: Metadata = {
  title: {
    default: `Order-ahead websites for shops in ${site.city} | ${site.name}`,
    template: `%s | ${site.name}`,
  },
  description: `${site.name} makes order-ahead websites for sweet, farsan and snack shops in ${site.city}, ${site.state}: products and prices online, orders on WhatsApp, UPI payment and packed pickup.`,
};

export const viewport: Viewport = { themeColor: "#4c0f1c" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <FloatingWhatsapp />
      </body>
    </html>
  );
}
