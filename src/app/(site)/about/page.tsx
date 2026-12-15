import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, ChatIcon, ClockIcon, PercentIcon, PinIcon, SparkIcon, TickIcon } from "@/components/icons";
import { OwnerCard } from "@/components/OwnerCard";
import { defaultWhatsappText, owners, site } from "@/config/site";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: `About us: three people from ${site.city}`,
  description: `${site.name} is three people from ${site.city}, ${site.state}, making order-ahead websites for local sweet, farsan and snack shops. Fixed price, no commission, support in Gujarati.`,
};

const promises = [
  { icon: PercentIcon, title: "No commission", text: "Your orders and your money stay yours. We never take a share of your sales." },
  { icon: PinIcon, title: "Your name, your domain", text: "The website address is registered in your name, so it always belongs to you." },
  { icon: ChatIcon, title: "Help in Gujarati", text: "Talk to us in Gujarati or English, on WhatsApp or a call, whenever something needs changing." },
  { icon: TickIcon, title: "A fixed price", text: "You know the full price before we start. No surprise bills." },
];

const steps = [
  { title: "We talk", text: "On WhatsApp, a call or in person. We learn what you sell and how your customers order today." },
  { title: "You share your menu", text: "Your products, prices and timings. We help with the photos." },
  { title: "We build, you check", text: "You see the website on your own phone and tell us what to change." },
  { title: "Live, and we show you how", text: `Live in about ${site.readyInDays} days. We show you how orders arrive and how to ask for changes.` },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero + story */}
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
              <SparkIcon className="h-4 w-4" /> About us
            </p>
            <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
              Three people from {site.city}, <em className="text-maroon">helping local shops get orders online</em>
            </h1>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted lg:pt-14">
            <p>
              Customers already search on their phones before they leave home. But most local sweet and farsan shops have
              no website, and big delivery apps take a large commission on every order.
            </p>
            <p>
              {site.name} makes simple order-ahead websites for these shops. Customers see the menu and prices, order on
              WhatsApp, pay by UPI and pick up a packed order. The shop keeps every rupee.
            </p>
            <p className="font-semibold text-ink">We are a new business, and we are building it one shop at a time, here in {site.city}.</p>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="promise-title">
        <div className="container-site">
          <h2 id="promise-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">What we promise every shop</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {promises.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-maroon text-gold">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                <p className="mt-2 text-muted">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Owners */}
      <section className="py-12 md:py-16" aria-labelledby="team-title">
        <div className="container-site">
          <h2 id="team-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">The people you will talk to</h2>
          <p className="mt-2 text-lg text-muted">When you message {site.name}, you reach one of us, not a call centre.</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {owners.map((o) => (
              <OwnerCard key={o.firstName} owner={o} />
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="how-title">
        <div className="container-site">
          <h2 id="how-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">How we work with you</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-serif text-lg font-bold text-maroon-dark">{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-muted">
            <ClockIcon className="h-5 w-5 text-gold-text" /> Want to see the result first?{" "}
            <Link href="/demo/" className="font-semibold text-gold-text underline-offset-2 hover:underline">Try the live demo</Link>
          </p>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">Let&rsquo;s talk about your shop</h2>
            <p className="mt-1 text-white/75">Message us on WhatsApp, or send your details from the contact page.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold">
              <ChatIcon className="h-5 w-5" /> WhatsApp us
            </a>
            <Link href="/contact/" className="btn border border-white/30 text-white hover:bg-white/10">
              Contact page <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
