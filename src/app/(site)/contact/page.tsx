import type { Metadata } from "next";
import { ClockIcon, MailIcon, PhoneIcon, PinIcon, SparkIcon, WhatsappIcon } from "@/components/icons";
import { ShopForm } from "@/components/ShopForm";
import { defaultWhatsappText, site } from "@/config/site";
import { emailLink, phoneLink, whatsappLink } from "@/lib/contact";

export const metadata: Metadata = {
  title: `Contact us: shop websites in ${site.city}`,
  description: `WhatsApp, call or email ${site.name} in ${site.city}, ${site.state}, about an order-ahead website for your sweet, farsan or snack shop.`,
};

export default function ContactPage() {
  const cards = [
    { icon: WhatsappIcon, title: "WhatsApp", value: "Message us", href: whatsappLink(defaultWhatsappText), external: true },
    { icon: PhoneIcon, title: "Call", value: site.phone, href: phoneLink() },
    { icon: MailIcon, title: "Email", value: site.email, href: emailLink() },
    { icon: PinIcon, title: "Where we work", value: `${site.city}, ${site.state}` },
    { icon: ClockIcon, title: "Working hours", value: site.hours },
  ];

  return (
    <>
      <section className="border-b border-line">
        <div className="container-site py-12 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
            <SparkIcon className="h-4 w-4" /> Contact
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
            Tell us about <em className="text-maroon">your shop</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">
            Fill in a few details and send them on WhatsApp, or reach us directly. We&rsquo;ll show you the demo and suggest the right package.
          </p>
        </div>
      </section>

      <section className="bg-sand py-12 md:py-16">
        <div className="container-site grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:gap-10">
          <div className="rounded-2xl border border-line bg-white p-6 md:p-8" aria-labelledby="form-title">
            <h2 id="form-title" className="font-serif text-3xl font-bold">Your shop&rsquo;s details</h2>
            <p className="mt-1 mb-6 text-muted">Takes about a minute.</p>
            <ShopForm />
          </div>

          <ul className="grid content-start gap-4" aria-label="Other ways to reach us">
            {cards.map(({ icon: Icon, title, value, href, external }) => {
              const inner = (
                <>
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-[10px] bg-maroon text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold tracking-[0.1em] text-muted uppercase">{title}</span>
                    <span className="block text-lg font-semibold break-words">{value}</span>
                  </span>
                </>
              );
              return (
                <li key={title}>
                  {href ? (
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener" } : {})}
                      className="lift flex items-center gap-4 rounded-2xl border border-line bg-white p-5"
                    >
                      {inner}
                    </a>
                  ) : (
                    <div className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5">{inner}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>
    </>
  );
}
