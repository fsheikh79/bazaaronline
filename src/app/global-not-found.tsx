/* eslint-disable @next/next/no-html-link-for-pages -- global-not-found has no router context */
import type { Metadata } from "next";
import { site } from "@/config/site";
import { fontVariables } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: `Page not found | ${site.name}`,
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body className="grid min-h-screen place-items-center p-6 text-center">
        <main>
          <p className="font-serif text-7xl font-bold text-maroon">404</p>
          <h1 className="mt-4 font-serif text-3xl font-bold">This page is not here</h1>
          <p className="mt-2 text-lg text-muted">The link may be old or typed wrong.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a href="/" className="btn btn-gold">Go to the home page</a>
            <a href="/demo/" className="btn btn-outline">See the live demo</a>
          </div>
        </main>
      </body>
    </html>
  );
}
