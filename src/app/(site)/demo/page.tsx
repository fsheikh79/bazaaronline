import type { Metadata } from "next";
import QRCode from "qrcode";
import { ArrowIcon, ChatIcon, ClockIcon, ShopIcon, SparkIcon } from "@/components/icons";
import { defaultWhatsappText, demoShopPath, site, siteUrl } from "@/config/site";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Live demo: try a sample shop website",
  description: `Try ${site.demoShop.name}, a sample order-ahead website by ${site.name}: choose sweets and farsan, pick a pickup time and see the WhatsApp order. Made in ${site.city}.`,
};

const steps = [
  { title: "Add 2 items", text: "Tap Add on any sweet or farsan." },
  { title: "Choose the weight", text: "250 g, 500 g or 1 kg. The price changes by itself." },
  { title: "Pick a pickup time", text: "Today or tomorrow, at a time that suits the customer." },
  { title: "Press WhatsApp", text: "See the ready-written order message the shop receives." },
];

const comingSoon = ["Cake shop", "Bakery", "Dairy", "Dry fruits"];

export default async function DemoPage() {
  const demoUrl = siteUrl + demoShopPath;
  const qr = await QRCode.toString(demoUrl, { type: "svg", margin: 1, color: { dark: "#231b17", light: "#ffffff" } });

  return (
    <>
      <section className="border-b border-line">
        <div className="container-site grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
              <SparkIcon className="h-4 w-4" /> Live demo
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
              Try a real demo, <em className="text-maroon">just like your customers would</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted md:text-xl">
              {site.demoShop.name} is a sample shop with a made-up name and prices. Everything works except real orders and real payments.
            </p>

            <a href={demoShopPath} className="btn btn-gold mt-8 w-full text-lg sm:w-auto lg:hidden">
              Open the demo shop <ArrowIcon />
            </a>

            <ol className="mt-10 grid gap-5 sm:grid-cols-2">
              {steps.map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-maroon font-serif text-lg font-bold text-white">{i + 1}</span>
                  <span>
                    <span className="block text-lg font-semibold">{s.title}</span>
                    <span className="text-muted">{s.text}</span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-8 hidden text-muted lg:block">
              Try it in the phone on the right, or{" "}
              <a href={demoShopPath} className="font-semibold text-gold-text underline-offset-2 hover:underline">
                open the demo shop full screen
              </a>
              .
            </p>
          </div>

          {/* Phone with the real demo inside (desktop) */}
          <div className="hidden lg:block">
            <div className="w-[380px] rounded-[44px] bg-[#1a0f0f] p-3 shadow-[0_40px_80px_-30px_rgb(76_15_28/0.6)]">
              <div className="mx-auto mb-2 h-1.5 w-20 rounded-full bg-white/20" />
              <iframe
                src={demoShopPath}
                title={`Sample shop website: ${site.demoShop.name}`}
                className="h-[720px] w-full rounded-[32px] bg-white"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      {/* QR for leaflets */}
      <section className="bg-sand" aria-labelledby="qr-title">
        <div className="container-site grid items-center gap-8 py-12 md:grid-cols-[auto_1fr]">
          <div
            className="h-44 w-44 rounded-xl border border-line bg-white p-3"
            role="img"
            aria-label={`QR code that opens ${demoUrl}`}
            dangerouslySetInnerHTML={{ __html: qr }}
          />
          <div>
            <h2 id="qr-title" className="font-serif text-3xl font-bold">Show it to a shop owner on their phone</h2>
            <p className="mt-2 max-w-2xl text-lg text-muted">
              Scan this code to open the demo shop. Print it on a leaflet or show it at the counter.
            </p>
            <p className="mt-2 text-sm text-muted">It opens {demoUrl}, so it works once the site is live on this domain.</p>
          </div>
        </div>
      </section>

      {/* More demos */}
      <section className="py-14" aria-labelledby="more-title">
        <div className="container-site">
          <h2 id="more-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">More demo shops</h2>
          <p className="mt-2 text-lg text-muted">We are making demos for other kinds of shops.</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {comingSoon.map((c) => (
              <li key={c} className="rounded-[var(--radius-card)] border border-dashed border-line bg-white p-5">
                <ShopIcon className="h-8 w-8 text-gold-text" />
                <p className="mt-3 text-lg font-semibold">{c}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <ClockIcon className="h-4 w-4" /> Coming soon
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">Want this for your shop?</h2>
            <p className="mt-1 text-white/75">Your products, your prices, your photos. Live in about {site.readyInDays} days.</p>
          </div>
          <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold">
            <ChatIcon className="h-5 w-5" /> Talk on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
