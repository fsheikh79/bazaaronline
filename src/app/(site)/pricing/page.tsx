import type { Metadata } from "next";
import Link from "next/link";
import { ArrowIcon, ChatIcon, ClockIcon, PercentIcon, PinIcon, SparkIcon, TickIcon } from "@/components/icons";
import { domainCostPerYear, packages, rupees, site, yearlyCare, type Package } from "@/config/site";
import { whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Pricing: shop websites from ₹5,999",
  description: `Fixed, one-time prices for your shop website in ${site.city}: Basic ${rupees(packages[0].price)}, Standard ${rupees(packages[1].price)}, Premium ${rupees(packages[2].price)}. No commission on orders. Live in about ${site.readyInDays} days.`,
};

const packageMessage = (p: Package) =>
  `Hi ${site.name}, I want the ${p.name} shop website (${rupees(p.price)}) for my shop. Shop name: …, Area: …`;
const unsureMessage = `Hi ${site.name}, I am not sure which package fits my shop. Shop name: …, Type of shop: …, About how many products: …`;

type Cell = string | boolean;
const compare: { label: string; values: [Cell, Cell, Cell] }[] = [
  { label: "Products", values: ["Up to 30", "Up to 80", "Unlimited"] },
  { label: "Orders on WhatsApp and call", values: [true, true, true] },
  { label: "UPI QR payment", values: [true, true, true] },
  { label: "Languages", values: ["One", "Gujarati + English", "Gujarati + English"] },
  { label: "Product photos", values: ["10", "25", "Full photo shoot"] },
  { label: "Google Maps listing help", values: [false, true, true] },
  { label: "Festival banner", values: [false, "1", "1"] },
  { label: "Instagram reel", values: [false, false, "1"] },
  { label: "Gift box and bulk order section", values: [false, false, true] },
  { label: "Priority changes", values: [false, false, "3 months"] },
  { label: "Ready in", values: [`About ${site.readyInDays} days`, `About ${site.readyInDays} days`, `About ${site.readyInDays} days`] },
];

const faqs = [
  {
    q: "Is there a monthly fee?",
    a: `No. You pay once for the website. Yearly care (${rupees(yearlyCare.min)}–${rupees(yearlyCare.max)} a year) is optional, and covers updates like new prices and festival banners.`,
  },
  { q: "Do you take a commission on orders?", a: "No, never. Customers order straight from you on WhatsApp or by phone, and pay you directly." },
  {
    q: "Who pays for the domain?",
    a: `You do, about ${rupees(domainCostPerYear)} a year. It is registered in your name, so the website address always belongs to you. We set it up for you.`,
  },
  { q: "How long does it take?", a: `About ${site.readyInDays} days after we have your product list, prices and photos.` },
  { q: "How do customers pay?", a: "By UPI to your own QR code, or at the counter when they pick up. The money goes straight to your account, not through us." },
  { q: "Can I see a demo first?", a: "Yes. Try the sample shop on our live demo page, or message us and we will show it to you at your shop." },
];

function CellValue({ v }: { v: Cell }) {
  if (v === true) return <TickIcon className="mx-auto h-5 w-5 text-wa" />;
  if (v === false) return <span className="text-muted/60" aria-label="Not included">–</span>;
  return <>{v}</>;
}

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-site py-12 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
            <SparkIcon className="h-4 w-4" /> Pricing
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
            Simple, fixed prices. <em className="text-maroon">No commission, ever.</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">
            One price for your website, paid once. Every order and every rupee goes straight to you.
          </p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted">
            <li className="flex items-center gap-2"><PercentIcon className="h-5 w-5 text-gold-text" /> Zero commission</li>
            <li className="flex items-center gap-2"><ClockIcon className="h-5 w-5 text-gold-text" /> Live in about {site.readyInDays} days</li>
            <li className="flex items-center gap-2"><PinIcon className="h-5 w-5 text-gold-text" /> Made in {site.city}</li>
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section className="py-12 md:py-16" aria-labelledby="packages-title">
        <div className="container-site">
          <h2 id="packages-title" className="sr-only">Packages</h2>
          <ul className="grid items-stretch gap-5 lg:grid-cols-3">
            {packages.map((p, i) => {
              const dark = !!p.popular;
              return (
                <li
                  key={p.id}
                  className={`relative flex flex-col rounded-2xl border p-6 md:p-8 ${dark ? "border-maroon bg-maroon text-white shadow-[0_30px_60px_-30px_rgb(76_15_28/0.7)] lg:-my-3 lg:py-11" : "border-line bg-white"}`}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-6 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-[#2b1d08]">Most popular</span>
                  )}
                  <h3 className="font-serif text-2xl font-bold">{p.name}</h3>
                  <p className={`mt-1 ${dark ? "text-white/75" : "text-muted"}`}>{p.forWho}</p>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="font-serif text-5xl font-bold">{rupees(p.price)}</span>
                    <span className={dark ? "text-white/75" : "text-muted"}>one-time</span>
                  </p>
                  {i > 0 && <p className={`mt-5 text-sm font-semibold ${dark ? "text-gold" : "text-gold-text"}`}>Everything in {packages[i - 1].name}, plus:</p>}
                  <ul className={`grid gap-2.5 ${i > 0 ? "mt-3" : "mt-5"}`}>
                    {p.features.map((f) => (
                      <li key={f} className="flex gap-3">
                        <TickIcon className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold" : "text-wa"}`} /> {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <a
                      href={whatsappLink(packageMessage(p))}
                      target="_blank"
                      rel="noopener"
                      className={`btn w-full ${dark ? "btn-gold" : "border border-maroon text-maroon hover:bg-maroon hover:text-white"}`}
                    >
                      Choose {p.name} <ArrowIcon />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-muted">
            Domain (about {rupees(domainCostPerYear)} a year) is separate and in your name. Not sure?{" "}
            <Link href="/demo/" className="font-semibold text-gold-text underline-offset-2 hover:underline">Try the live demo</Link>.
          </p>
        </div>
      </section>

      {/* Compare */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="compare-title">
        <div className="container-site">
          <h2 id="compare-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">Compare packages</h2>
          <p className="mt-2 text-muted sm:hidden">Swipe the table sideways to see all three packages.</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white sm:mt-8">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 bg-white p-4 font-semibold text-muted">What you get</th>
                  {packages.map((p) => (
                    <th key={p.id} scope="col" className={`p-4 text-center ${p.popular ? "bg-maroon text-white" : ""}`}>
                      <span className="block font-serif text-xl">{p.name}</span>
                      <span className={`text-sm font-medium ${p.popular ? "text-white/80" : "text-muted"}`}>{rupees(p.price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="sticky left-0 bg-white p-4 font-medium">{row.label}</th>
                    {row.values.map((v, i) => (
                      <td key={i} className={`p-4 text-center ${packages[i].popular ? "bg-maroon/[0.06] font-semibold" : ""}`}>
                        <CellValue v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* After launch */}
      <section className="py-12 md:py-16" aria-labelledby="after-title">
        <div className="container-site">
          <h2 id="after-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">After your website is live</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">Yearly care · optional</p>
              <p className="mt-2 font-serif text-3xl font-bold">
                {rupees(yearlyCare.min)}–{rupees(yearlyCare.max)}
                <span className="font-sans text-base font-medium text-muted"> a year</span>
              </p>
              <ul className="mt-4 grid gap-2">
                {yearlyCare.includes.map((x) => (
                  <li key={x} className="flex gap-3"><TickIcon className="mt-0.5 h-5 w-5 shrink-0 text-wa" /> {x}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">Your domain</p>
              <p className="mt-2 font-serif text-3xl font-bold">
                About {rupees(domainCostPerYear)}
                <span className="font-sans text-base font-medium text-muted"> a year</span>
              </p>
              <p className="mt-4 text-muted">
                Your website address, like yourshop.in, registered in your own name. You pay the domain company; we set it up.
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">Commission</p>
              <p className="mt-2 font-serif text-3xl font-bold">₹0</p>
              <p className="mt-4 text-muted">
                No fee per order, no share of your sales. Customers pay you directly by UPI or at the counter.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="faq-title">
        <div className="container-site max-w-4xl">
          <h2 id="faq-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">Questions shop owners ask</h2>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
            {faqs.map((f) => (
              <details key={f.q} className="group p-5 md:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold-text transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">Not sure which one fits your shop?</h2>
            <p className="mt-1 text-white/75">Tell us about your shop and we will suggest the right package.</p>
          </div>
          <a href={whatsappLink(unsureMessage)} target="_blank" rel="noopener" className="btn btn-gold">
            <ChatIcon className="h-5 w-5" /> Ask on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
