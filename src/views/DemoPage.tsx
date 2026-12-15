import QRCode from "qrcode";
import { ArrowIcon, ChatIcon, ClockIcon, ShopIcon, SparkIcon } from "@/components/icons";
import { demoShopPath, site, siteUrl } from "@/config/site";
import { getDict, tr, type Lang } from "@/i18n";
import { pageMeta } from "@/i18n/meta";
import { defaultWhatsappLink } from "@/lib/contact";

const shopName = (lang: Lang) => (lang === "gu" ? site.demoShop.nameGu : site.demoShop.name);
/** The demo shop opens in the page's language. */
const shopPath = (lang: Lang) => (lang === "gu" ? `${demoShopPath}?lang=gu` : demoShopPath);

export const demoMeta = (lang: Lang) => {
  const d = getDict(lang).demo;
  return pageMeta(lang, "/demo/", d.metaTitle, tr(lang, d.metaDescription, { shop: shopName(lang) }));
};

export async function DemoPage({ lang }: { lang: Lang }) {
  const d = getDict(lang).demo;
  const h = getDict(lang).home;
  const path = shopPath(lang);
  const demoUrl = siteUrl + path;
  const qr = await QRCode.toString(demoUrl, { type: "svg", margin: 1, color: { dark: "#231b17", light: "#ffffff" } });

  return (
    <>
      <section className="border-b border-line">
        <div className="container-site grid items-center gap-12 py-12 md:py-16 lg:grid-cols-[1fr_auto] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
              <SparkIcon className="h-4 w-4" /> {d.eyebrow}
            </p>
            <h1 className="mt-6 max-w-2xl font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
              {d.titleA} <em className="text-maroon">{d.titleB}</em>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-muted md:text-xl">{tr(lang, d.intro, { shop: shopName(lang) })}</p>

            <a href={path} className="btn btn-gold mt-8 w-full text-lg sm:w-auto lg:hidden">
              {d.open} <ArrowIcon />
            </a>

            <ol className="mt-10 grid gap-5 sm:grid-cols-2">
              {d.steps.map((s, i) => (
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
              {d.hintA}{" "}
              <a href={path} className="font-semibold text-gold-text underline-offset-2 hover:underline">
                {d.hintLink}
              </a>
              .
            </p>
          </div>

          {/* Phone with the real demo inside (desktop) */}
          <div className="hidden lg:block">
            <div className="w-[380px] rounded-[44px] bg-[#1a0f0f] p-3 shadow-[0_40px_80px_-30px_rgb(76_15_28/0.6)]">
              <div className="mx-auto mb-2 h-1.5 w-20 rounded-full bg-white/20" />
              <iframe src={path} title={tr(lang, d.frameTitle, { shop: shopName(lang) })} className="h-[720px] w-full rounded-[32px] bg-white" loading="lazy" />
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
            aria-label={tr(lang, d.qrAria, { url: demoUrl })}
            dangerouslySetInnerHTML={{ __html: qr }}
          />
          <div>
            <h2 id="qr-title" className="font-serif text-3xl font-bold">{d.qrTitle}</h2>
            <p className="mt-2 max-w-2xl text-lg text-muted">{d.qrText}</p>
            <p className="mt-2 text-sm break-all text-muted">{tr(lang, d.qrNote, { url: demoUrl })}</p>
          </div>
        </div>
      </section>

      {/* More demos */}
      <section className="py-14" aria-labelledby="more-title">
        <div className="container-site">
          <h2 id="more-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{d.moreTitle}</h2>
          <p className="mt-2 text-lg text-muted">{d.moreText}</p>
          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {d.more.map((c) => (
              <li key={c} className="rounded-[var(--radius-card)] border border-dashed border-line bg-white p-5">
                <ShopIcon className="h-8 w-8 text-gold-text" />
                <p className="mt-3 text-lg font-semibold">{c}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                  <ClockIcon className="h-4 w-4" /> {d.soon}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">{d.bandTitle}</h2>
            <p className="mt-1 text-white/75">{tr(lang, d.bandText)}</p>
          </div>
          <a href={defaultWhatsappLink(lang)} target="_blank" rel="noopener" className="btn btn-gold">
            <ChatIcon className="h-5 w-5" /> {h.ctaWa}
          </a>
        </div>
      </section>
    </>
  );
}
