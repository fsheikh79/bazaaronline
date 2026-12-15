import type { Lang } from "@/i18n";
import { getDict } from "@/i18n";
import { fontVariables } from "@/app/fonts";
import { FloatingWhatsapp } from "./FloatingWhatsapp";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { TopBar } from "./TopBar";

/** <html> and the page frame for the main site, in one language. */
export function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang} className={`${fontVariables}${lang === "gu" ? " gu" : ""}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-white focus:px-4 focus:py-2">
          {getDict(lang).common.skip}
        </a>
        <TopBar lang={lang} />
        <Header lang={lang} />
        <main id="main">{children}</main>
        <Footer lang={lang} />
        <FloatingWhatsapp lang={lang} />
      </body>
    </html>
  );
}
