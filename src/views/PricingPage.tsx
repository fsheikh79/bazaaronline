import Link from "next/link";
import { ArrowIcon, ChatIcon, ClockIcon, PercentIcon, PinIcon, SparkIcon, TickIcon } from "@/components/icons";
import { domainCostPerYear, packages, rupees, yearlyCare } from "@/config/site";
import { getDict, localePath, tr, type Lang } from "@/i18n";
import { pageMeta } from "@/i18n/meta";
import { whatsappLink } from "@/lib/contact";

type Cell = string | boolean;
const care = `${rupees(yearlyCare.min)}–${rupees(yearlyCare.max)}`;
const domain = rupees(domainCostPerYear);

export const pricingMeta = (lang: Lang) => {
  const t = getDict(lang).pricing;
  const vars = { p0: rupees(packages[0].price), p1: rupees(packages[1].price), p2: rupees(packages[2].price) };
  return pageMeta(lang, "/pricing/", tr(lang, t.metaTitle, vars), tr(lang, t.metaDescription, vars));
};

function CellValue({ v, notIncluded }: { v: Cell; notIncluded: string }) {
  if (v === true) return <TickIcon className="mx-auto h-5 w-5 text-wa" />;
  if (v === false) return <span className="text-muted/60" aria-label={notIncluded}>–</span>;
  return <>{v}</>;
}

export function PricingPage({ lang }: { lang: Lang }) {
  const t = getDict(lang).pricing;
  const r = t.rows;
  const v = t.values;
  const days = tr(lang, v.aboutDays);
  const compare: { label: string; values: [Cell, Cell, Cell] }[] = [
    { label: r.products, values: [v.upTo30, v.upTo80, v.unlimited] },
    { label: r.orders, values: [true, true, true] },
    { label: r.upi, values: [true, true, true] },
    { label: r.languages, values: [v.one, v.both, v.both] },
    { label: r.photos, values: ["10", "25", v.shoot] },
    { label: r.maps, values: [false, true, true] },
    { label: r.banner, values: [false, "1", "1"] },
    { label: r.reel, values: [false, false, "1"] },
    { label: r.gift, values: [false, false, true] },
    { label: r.priority, values: [false, false, v.months3] },
    { label: r.ready, values: [days, days, days] },
  ];
  const vars = { care, domain };

  return (
    <>
      {/* Hero */}
      <section className="border-b border-line">
        <div className="container-site py-12 md:py-16">
          <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
            <SparkIcon className="h-4 w-4" /> {t.eyebrow}
          </p>
          <h1 className="mt-6 max-w-3xl font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
            {t.titleA} <em className="text-maroon">{t.titleB}</em>
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted md:text-xl">{t.intro}</p>
          <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-muted">
            {[PercentIcon, ClockIcon, PinIcon].map((Icon, i) => (
              <li key={i} className="flex items-center gap-2">
                <Icon className="h-5 w-5 text-gold-text" /> {tr(lang, t.points[i])}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Packages */}
      <section className="py-12 md:py-16" aria-labelledby="packages-title">
        <div className="container-site">
          <h2 id="packages-title" className="sr-only">{t.packagesTitle}</h2>
          <ul className="grid items-stretch gap-5 lg:grid-cols-3">
            {packages.map((p, i) => {
              const dark = !!p.popular;
              const name = p.name[lang];
              return (
                <li
                  key={p.id}
                  className={`relative flex flex-col rounded-2xl border p-6 md:p-8 ${dark ? "border-maroon bg-maroon text-white shadow-[0_30px_60px_-30px_rgb(76_15_28/0.7)] lg:-my-3 lg:py-11" : "border-line bg-white"}`}
                >
                  {p.popular && (
                    <span className="absolute -top-3.5 left-6 rounded-full bg-gold px-3 py-1 text-sm font-semibold text-[#2b1d08]">{t.popular}</span>
                  )}
                  <h3 className="font-serif text-2xl font-bold">{name}</h3>
                  <p className={`mt-1 ${dark ? "text-white/75" : "text-muted"}`}>{p.forWho[lang]}</p>
                  <p className="mt-5 flex items-baseline gap-2">
                    <span className="font-serif text-5xl font-bold">{rupees(p.price)}</span>
                    <span className={dark ? "text-white/75" : "text-muted"}>{t.oneTime}</span>
                  </p>
                  {i > 0 && (
                    <p className={`mt-5 text-sm font-semibold ${dark ? "text-gold" : "text-gold-text"}`}>
                      {tr(lang, t.everything, { name: packages[i - 1].name[lang] })}
                    </p>
                  )}
                  <ul className={`grid gap-2.5 ${i > 0 ? "mt-3" : "mt-5"}`}>
                    {p.features.map((f) => (
                      <li key={f.en} className="flex gap-3">
                        <TickIcon className={`mt-0.5 h-5 w-5 shrink-0 ${dark ? "text-gold" : "text-wa"}`} /> {f[lang]}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8">
                    <a
                      href={whatsappLink(tr(lang, t.waPackage, { pkg: name, price: rupees(p.price) }))}
                      target="_blank"
                      rel="noopener"
                      className={`btn w-full ${dark ? "btn-gold" : "border border-maroon text-maroon hover:bg-maroon hover:text-white"}`}
                    >
                      {tr(lang, t.choose, { name })} <ArrowIcon />
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
          <p className="mt-6 text-center text-muted">
            {tr(lang, t.belowA, vars)}{" "}
            <Link href={localePath(lang, "/demo/")} className="font-semibold text-gold-text underline-offset-2 hover:underline">{t.belowLink}</Link>.
          </p>
        </div>
      </section>

      {/* Compare */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="compare-title">
        <div className="container-site">
          <h2 id="compare-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{t.compareTitle}</h2>
          <p className="mt-2 text-muted sm:hidden">{t.swipe}</p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white sm:mt-8">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr>
                  <th scope="col" className="sticky left-0 bg-white p-4 font-semibold text-muted">{t.whatYouGet}</th>
                  {packages.map((p) => (
                    <th key={p.id} scope="col" className={`p-4 text-center ${p.popular ? "bg-maroon text-white" : ""}`}>
                      <span className="block font-serif text-xl">{p.name[lang]}</span>
                      <span className={`text-sm font-medium ${p.popular ? "text-white/80" : "text-muted"}`}>{rupees(p.price)}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {compare.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <th scope="row" className="sticky left-0 bg-white p-4 font-medium">{row.label}</th>
                    {row.values.map((val, i) => (
                      <td key={i} className={`p-4 text-center ${packages[i].popular ? "bg-maroon/[0.06] font-semibold" : ""}`}>
                        <CellValue v={val} notIncluded={t.notIncluded} />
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
          <h2 id="after-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{t.afterTitle}</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">{t.careLabel}</p>
              <p className="mt-2 font-serif text-3xl font-bold">
                {care}
                <span className="font-sans text-base font-medium text-muted"> {t.aYear}</span>
              </p>
              <ul className="mt-4 grid gap-2">
                {yearlyCare.includes.map((x) => (
                  <li key={x.en} className="flex gap-3"><TickIcon className="mt-0.5 h-5 w-5 shrink-0 text-wa" /> {x[lang]}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">{t.domainLabel}</p>
              <p className="mt-2 font-serif text-3xl font-bold">
                {tr(lang, t.domainAbout, vars)}
                <span className="font-sans text-base font-medium text-muted"> {t.aYear}</span>
              </p>
              <p className="mt-4 text-muted">{t.domainText}</p>
            </div>
            <div className="rounded-2xl border border-line bg-white p-6">
              <p className="text-sm font-semibold tracking-[0.12em] text-gold-text uppercase">{t.commissionLabel}</p>
              <p className="mt-2 font-serif text-3xl font-bold">₹0</p>
              <p className="mt-4 text-muted">{t.commissionText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="faq-title">
        <div className="container-site max-w-4xl">
          <h2 id="faq-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{t.faqTitle}</h2>
          <div className="mt-8 divide-y divide-line rounded-2xl border border-line bg-white">
            {t.faqs.map((f) => (
              <details key={f.q} className="group p-5 md:px-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <span className="text-2xl leading-none text-gold-text transition-transform group-open:rotate-45" aria-hidden>+</span>
                </summary>
                <p className="mt-3 text-muted">{tr(lang, f.a, vars)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">{t.bandTitle}</h2>
            <p className="mt-1 text-white/75">{t.bandText}</p>
          </div>
          <a href={whatsappLink(tr(lang, t.waUnsure))} target="_blank" rel="noopener" className="btn btn-gold">
            <ChatIcon className="h-5 w-5" /> {t.bandCta}
          </a>
        </div>
      </section>
    </>
  );
}
