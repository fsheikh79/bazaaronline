import { site } from "@/config/site";
import { getDict, type Lang } from "@/i18n";
import { QrIcon, TickIcon } from "../icons";
import { ShopMock } from "./ShopMock";

/** Gold line mandala behind the mock-ups. */
function Mandala({ className }: { className?: string }) {
  const petals = Array.from({ length: 16 }, (_, i) => i * 22.5);
  return (
    <svg viewBox="-100 -100 200 200" className={className} aria-hidden fill="none" stroke="currentColor" strokeWidth="0.6">
      {[96, 80, 58, 30].map((r) => (
        <circle key={r} r={r} />
      ))}
      {petals.map((a) => (
        <g key={a} transform={`rotate(${a})`}>
          <path d="M0 -30 C12 -46 12 -64 0 -80 C-12 -64 -12 -46 0 -30Z" />
          <path d="M0 -58 C7 -66 7 -74 0 -80" />
          <circle cy="-88" r="2.5" />
        </g>
      ))}
    </svg>
  );
}

export function HeroVisual({ lang }: { lang: Lang }) {
  const h = getDict(lang).home;
  const c = getDict(lang).common;
  return (
    <div className="relative mx-auto w-full max-w-[680px] lg:max-w-none" role="img" aria-label={h.visualAria}>
      <Mandala className="pointer-events-none absolute -top-24 -right-40 hidden w-[560px] text-gold/40 lg:block" />

      <div className="relative pr-[22%] pb-24 sm:pb-14">
        {/* Browser */}
        <div className="overflow-hidden rounded-[10px] border border-line bg-white shadow-[0_30px_60px_-30px_rgb(76_15_28/0.5)]">
          <div className="flex items-center gap-3 border-b border-line bg-[#f6f1e8] px-3 py-2">
            <span className="flex gap-1.5">
              <i className="h-2.5 w-2.5 rounded-full bg-[#d9cfc0]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#d9cfc0]" />
              <i className="h-2.5 w-2.5 rounded-full bg-[#d9cfc0]" />
            </span>
            <span className="flex-1 truncate rounded-md bg-white px-3 py-1 text-[11px] text-muted">{site.demoShop.domain}</span>
          </div>
          <div className="aspect-[16/10] [container-type:inline-size]">
            <ShopMock />
          </div>
        </div>

        {/* Phone */}
        <div className="float absolute top-[-6%] right-0 w-[30%] rounded-[16px] bg-[#1a0f0f] p-[3px] sm:rounded-[24px] sm:p-[5px] shadow-[0_30px_50px_-20px_rgb(0_0_0/0.55)]">
          <div className="aspect-[9/18] overflow-hidden rounded-[13px] sm:rounded-[20px] [container-type:inline-size]">
            <ShopMock phone />
          </div>
        </div>

        {/* WhatsApp order bubble */}
        <div className="float-slow absolute bottom-0 left-[-2%] w-[min(270px,64%)] rounded-xl rounded-tl-sm bg-[#dcf8c6] p-2.5 text-[12px] sm:p-3 leading-snug text-ink shadow-[0_18px_40px_-18px_rgb(0_0_0/0.45)] sm:left-[-6%] sm:text-sm">
          <p className="font-semibold text-wa">{h.bubbleTitle}</p>
          <p>{h.bubbleItems}</p>
          <p className="flex items-center gap-1">
            {h.bubblePickup} <TickIcon className="h-4 w-4" />
          </p>
          <p className="mt-0.5 text-right text-[11px] text-muted">{c.sampleOrder}</p>
        </div>

        {/* UPI chip */}
        <div className="absolute right-0 bottom-2 flex items-center gap-2 rounded-xl bg-white px-3 py-2 sm:right-[10%] sm:gap-3 sm:px-4 sm:py-2.5 shadow-[0_18px_40px_-18px_rgb(0_0_0/0.4)]">
          <QrIcon className="h-6 w-6 text-ink sm:h-7 sm:w-7" />
          <span className="text-[12px] leading-tight sm:text-sm">
            <span className="block font-semibold">{h.upiTitle}</span>
            <span className="text-muted">{h.upiText}</span>
          </span>
        </div>
      </div>
    </div>
  );
}
