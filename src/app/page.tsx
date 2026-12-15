import Link from "next/link";
import { HeroVisual } from "@/components/home/HeroVisual";
import { ShopArt, type ShopKind } from "@/components/home/ShopArt";
import { ArrowIcon, ChatIcon, ClockIcon, PercentIcon, QrIcon, SparkIcon, TickIcon } from "@/components/icons";
import { defaultWhatsappText, site } from "@/config/site";
import { whatsappLink } from "@/lib/contact";

const features = [
  { icon: PercentIcon, title: "Zero commission", text: "Every rupee goes to you" },
  { icon: ChatIcon, title: "WhatsApp orders", text: "Written, never missed" },
  { icon: QrIcon, title: "UPI QR payments", text: "Straight to your account" },
  { icon: ClockIcon, title: `Live in ${site.readyInDays} days`, text: "Photos and setup by us" },
];

const shopKinds: { kind: ShopKind; name: string }[] = [
  { kind: "sweets", name: "Sweet shops" },
  { kind: "farsan", name: "Farsan and namkeen" },
  { kind: "snacks", name: "Snack counters" },
  { kind: "gifts", name: "Festival gift boxes" },
  { kind: "jalebi", name: "Desserts and jalebi" },
];

const reasons = ["We visit your shop", "Gujarati and English", "Your own .in domain", "Fixed, honest price"];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="overflow-hidden">
        <div className="container-site grid items-center gap-12 py-10 md:py-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
              <SparkIcon className="h-4 w-4" /> Order-ahead websites for local shops
            </p>
            <h1 className="mt-6 font-serif text-[2.6rem] leading-[1.06] font-bold tracking-tight text-ink sm:text-[3.2rem] xl:text-[3.5rem]">
              {site.city}&rsquo;s shops, now online, with{" "}
              <em className="text-maroon">orders ready before customers arrive.</em>
            </h1>
            <p lang="gu" className="font-gu mt-4 text-xl font-bold text-gold-text md:text-2xl">
              તમારી દુકાન, હવે ઓનલાઇન
            </p>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
              Customers see your products and prices, order on WhatsApp, pay by UPI and pick up a packed order.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/demo/" className="btn btn-gold">
                See a live demo <ArrowIcon />
              </Link>
              <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-outline">
                <ChatIcon className="h-5 w-5" /> Talk on WhatsApp
              </a>
            </div>
          </div>
          <HeroVisual />
        </div>
      </section>

      {/* Feature strip */}
      <section aria-label="What you get" className="border-y border-line bg-sand">
        <ul className="container-site grid gap-6 py-7 sm:grid-cols-2 lg:grid-cols-4 lg:justify-between">
          {features.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] border border-line bg-white text-gold-text">
                <Icon className="h-6 w-6" />
              </span>
              <span>
                <span className="block text-lg font-semibold">{title}</span>
                <span className="text-muted">{text}</span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {/* Shop types */}
      <section className="py-14 md:py-16" aria-labelledby="kinds-title">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 id="kinds-title" className="font-serif text-3xl font-bold tracking-tight md:text-[2.4rem]">
                Websites for every kind of local shop
              </h2>
              <p className="mt-2 text-lg text-muted">Your products, your prices, your photos. Customers order before they arrive.</p>
            </div>
            <Link href="/demo/" className="inline-flex items-center gap-2 font-semibold text-gold-text hover:text-maroon">
              See all demos <ArrowIcon className="h-5 w-5" />
            </Link>
          </div>
          <ul className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5 lg:gap-5">
            {shopKinds.map(({ kind, name }) => (
              <li key={kind}>
                <Link href="/demo/" className="lift block overflow-hidden rounded-[var(--radius-card)] bg-maroon text-white">
                  <span className="block aspect-[28/11]">
                    <ShopArt kind={kind} />
                  </span>
                  <span className="flex items-center justify-between gap-2 px-4 py-3.5 font-serif text-lg font-bold md:text-xl">
                    {name} <ArrowIcon className="h-5 w-5 shrink-0 text-gold" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-right text-sm text-muted">Drawings for illustration. Demo shops use made-up names.</p>
        </div>
      </section>

      {/* Why us */}
      <section className="bg-maroon text-white" aria-labelledby="why-title">
        <div className="container-site grid items-center gap-8 py-10 lg:grid-cols-[auto_1fr_auto] lg:gap-14">
          <div>
            <h2 id="why-title" className="font-serif text-3xl font-bold tracking-tight md:text-[2.2rem]">
              Why shops choose us
            </h2>
            <p className="mt-1 text-white/75">Made in {site.city}, for {site.city}&rsquo;s shops</p>
          </div>
          <ul className="grid gap-3 sm:grid-cols-2 sm:gap-x-10">
            {reasons.map((r) => (
              <li key={r} className="flex items-center gap-3 text-lg">
                <TickIcon className="h-5 w-5 shrink-0 text-gold" /> {r}
              </li>
            ))}
          </ul>
          <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold justify-self-start">
            Book a free demo <ArrowIcon />
          </a>
        </div>
      </section>
    </>
  );
}
