/* eslint-disable @next/next/no-html-link-for-pages -- global-not-found has no router context */
import type { Metadata } from "next";
import { site } from "@/config/site";
import { en } from "@/i18n/en";
import { gu } from "@/i18n/gu";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

/** One static 404 for both languages, so it shows both. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-screen place-items-center p-6 text-center">
        <main>
          <p className="font-serif text-7xl font-bold text-maroon">404</p>
          <h1 className="mt-4 font-serif text-3xl font-bold">{en.notFound.title}</h1>
          <p className="mt-2 text-lg text-muted">{en.notFound.text}</p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <a href="/" className="btn btn-gold">{en.notFound.home}</a>
            <a href="/demo/" className="btn btn-outline">{en.notFound.demo}</a>
          </div>
          <div lang="gu" className="font-gu mt-10 border-t border-line pt-8">
            <p className="text-2xl font-bold">{gu.notFound.title}</p>
            <p className="mt-2 text-lg text-muted">{gu.notFound.text}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a href="/gu/" className="btn btn-gold">{gu.notFound.home}</a>
              <a href="/gu/demo/" className="btn btn-outline">{gu.notFound.demo}</a>
            </div>
          </div>
        </main>
      </body>
    </html>
  );
}
