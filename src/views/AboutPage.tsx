import Link from "next/link";
import { ArrowIcon, ChatIcon, ClockIcon, PercentIcon, PinIcon, SparkIcon, TickIcon } from "@/components/icons";
import { OwnerCard } from "@/components/OwnerCard";
import { owners } from "@/config/site";
import { getDict, localePath, tr, type Lang } from "@/i18n";
import { pageMeta } from "@/i18n/meta";
import { defaultWhatsappLink } from "@/lib/contact";

const promiseIcons = [PercentIcon, PinIcon, ChatIcon, TickIcon];

export const aboutMeta = (lang: Lang) => {
  const a = getDict(lang).about;
  return pageMeta(lang, "/about/", tr(lang, a.metaTitle), tr(lang, a.metaDescription));
};

export function AboutPage({ lang }: { lang: Lang }) {
  const a = getDict(lang).about;
  return (
    <>
      {/* Hero + story */}
      <section className="border-b border-line">
        <div className="container-site grid gap-10 py-12 md:py-16 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-gold-light px-4 py-2 text-[13px] font-semibold tracking-[0.12em] text-gold-text uppercase">
              <SparkIcon className="h-4 w-4" /> {a.eyebrow}
            </p>
            <h1 className="mt-6 font-serif text-[2.4rem] leading-[1.08] font-bold tracking-tight sm:text-5xl">
              {tr(lang, a.titleA)} <em className="text-maroon">{a.titleB}</em>
            </h1>
          </div>
          <div className="space-y-4 text-lg leading-relaxed text-muted lg:pt-14">
            <p>{tr(lang, a.p1)}</p>
            <p>{tr(lang, a.p2)}</p>
            <p className="font-semibold text-ink">{tr(lang, a.p3)}</p>
          </div>
        </div>
      </section>

      {/* Promises */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="promise-title">
        <div className="container-site">
          <h2 id="promise-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{a.promiseTitle}</h2>
          <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.promises.map(({ title, text }, i) => {
              const Icon = promiseIcons[i];
              return (
                <li key={title} className="rounded-2xl border border-line bg-white p-6">
                  <span className="grid h-12 w-12 place-items-center rounded-[10px] bg-maroon text-gold">
                    <Icon className="h-6 w-6" />
                  </span>
                  <h3 className="mt-4 text-xl font-semibold">{title}</h3>
                  <p className="mt-2 text-muted">{text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Owners */}
      <section className="py-12 md:py-16" aria-labelledby="team-title">
        <div className="container-site">
          <h2 id="team-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{a.teamTitle}</h2>
          <p className="mt-2 text-lg text-muted">{tr(lang, a.teamText)}</p>
          <ul className="mt-8 grid gap-5 md:grid-cols-3">
            {owners.map((o) => (
              <OwnerCard key={o.firstName} owner={o} lang={lang} />
            ))}
          </ul>
        </div>
      </section>

      {/* How we work */}
      <section className="bg-sand py-12 md:py-16" aria-labelledby="how-title">
        <div className="container-site">
          <h2 id="how-title" className="font-serif text-3xl font-bold md:text-[2.2rem]">{a.howTitle}</h2>
          <ol className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {a.steps.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-line bg-white p-6">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gold font-serif text-lg font-bold text-maroon-dark">{i + 1}</span>
                <h3 className="mt-4 text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-muted">{tr(lang, s.text)}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 flex flex-wrap items-center gap-2 text-muted">
            <ClockIcon className="h-5 w-5 text-gold-text" /> {a.demoQ}{" "}
            <Link href={localePath(lang, "/demo/")} className="font-semibold text-gold-text underline-offset-2 hover:underline">{a.demoLink}</Link>
          </p>
        </div>
      </section>

      <section className="bg-maroon text-white">
        <div className="container-site flex flex-wrap items-center justify-between gap-6 py-10">
          <div>
            <h2 className="font-serif text-3xl font-bold">{a.bandTitle}</h2>
            <p className="mt-1 text-white/75">{a.bandText}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={defaultWhatsappLink(lang)} target="_blank" rel="noopener" className="btn btn-gold">
              <ChatIcon className="h-5 w-5" /> {a.bandWa}
            </a>
            <Link href={localePath(lang, "/contact/")} className="btn border border-white/30 text-white hover:bg-white/10">
              {a.bandContact} <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
