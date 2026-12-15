"use client";

import Link from "next/link";
import { useState, useSyncExternalStore } from "react";
import { pickupSlots, products, weights, type Category, type Product } from "@/config/demoShop";
import { site } from "@/config/site";
import { phoneLink, whatsappLink } from "@/lib/contact";
import { ArrowIcon, PhoneIcon, QrIcon, TickIcon, WhatsappIcon } from "../icons";
import { ProductArt } from "./ProductArt";

type Lang = "en" | "gu";

const T = {
  en: {
    sample: "Sample website · demo shop. Orders and payments here are not real.",
    back: "Back to Bazaar Online",
    call: "Call to order",
    hours: "Open daily 8:00 AM – 9:00 PM",
    heroA: "Order ahead.",
    heroB: "Pick up fresh & ready.",
    heroText: "Choose your farsan and mithai, tell us your pickup time on a call or WhatsApp, and we'll have it packed when you arrive.",
    steps: ["Choose items & weight", "Pick a pickup time", "Send your order on WhatsApp", "Collect & pay at the counter or by UPI"],
    tabs: { all: "All", sweets: "Sweets", farsan: "Farsan", gifts: "Gift boxes" } as Record<"all" | Category, string>,
    menuTitle: "Today's menu",
    perKg: "/ kg",
    perPc: "/ piece",
    perBox: "/ box",
    weight: "Weight",
    qty: "Quantity",
    add: "Add",
    inOrder: "in your order",
    less: "One less",
    more: "One more",
    cartBar: (n: number, total: string) => `${n} ${n === 1 ? "item" : "items"} · ${total}`,
    viewOrder: "View order",
    orderTitle: "Your order",
    empty: "Your order is empty. Add something from the menu above.",
    remove: "Remove",
    total: "Total",
    pickupDay: "Pickup day",
    today: "Today",
    tomorrow: "Tomorrow",
    pickupTime: "Pickup time",
    name: "Your name",
    namePh: "For example, Meena",
    pay: "How will you pay?",
    payUpi: "UPI now",
    payCounter: "At the counter",
    preview: "This is the message WhatsApp will send:",
    send: "Send order on WhatsApp",
    showQr: "Show UPI QR (demo)",
    qrNote: "Demo QR: it is not a real payment code. In a real shop website, this is the shop's own UPI QR and the money goes straight to the shop.",
    needName: "Please write your name.",
    footer: "Sample area, Bhavnagar · Demo shop with a made-up name and prices",
    madeBy: "Website by",
    msg: {
      hi: `Hi ${site.demoShop.name}! (SAMPLE ORDER from the demo website)`,
      name: "Name",
      pickup: "Pickup",
      total: "Total",
      payment: "Payment",
    },
  },
  gu: {
    sample: "નમૂનાની website · ડેમો દુકાન. અહીંના ઓર્ડર અને પેમેન્ટ સાચા નથી.",
    back: "Bazaar Online પર પાછા",
    call: "ઓર્ડર માટે કૉલ કરો",
    hours: "રોજ સવારે 8:00 થી રાત્રે 9:00 સુધી ખુલ્લું",
    heroA: "પહેલેથી ઓર્ડર કરો.",
    heroB: "તાજું અને પેક કરેલું લઈ જાઓ.",
    heroText: "ફરસાણ અને મીઠાઈ પસંદ કરો, કૉલ કે WhatsApp પર લેવા આવવાનો સમય જણાવો, અને તમે આવો ત્યારે પેક તૈયાર મળશે.",
    steps: ["વસ્તુ અને વજન પસંદ કરો", "લેવા આવવાનો સમય પસંદ કરો", "WhatsApp પર ઓર્ડર મોકલો", "કાઉન્ટર પર કે UPIથી ચૂકવીને લઈ જાઓ"],
    tabs: { all: "બધું", sweets: "મીઠાઈ", farsan: "ફરસાણ", gifts: "ગિફ્ટ બોક્સ" } as Record<"all" | Category, string>,
    menuTitle: "આજનું મેનુ",
    perKg: "/ કિલો",
    perPc: "/ નંગ",
    perBox: "/ બોક્સ",
    weight: "વજન",
    qty: "સંખ્યા",
    add: "ઉમેરો",
    inOrder: "તમારા ઓર્ડરમાં",
    less: "એક ઓછું",
    more: "એક વધારે",
    cartBar: (n: number, total: string) => `${n} વસ્તુ · ${total}`,
    viewOrder: "ઓર્ડર જુઓ",
    orderTitle: "તમારો ઓર્ડર",
    empty: "તમારો ઓર્ડર ખાલી છે. ઉપરના મેનુમાંથી કંઈક ઉમેરો.",
    remove: "કાઢો",
    total: "કુલ",
    pickupDay: "લેવા આવવાનો દિવસ",
    today: "આજે",
    tomorrow: "કાલે",
    pickupTime: "લેવા આવવાનો સમય",
    name: "તમારું નામ",
    namePh: "જેમ કે, મીના",
    pay: "પેમેન્ટ કેવી રીતે કરશો?",
    payUpi: "હમણાં UPIથી",
    payCounter: "કાઉન્ટર પર",
    preview: "WhatsApp પર આ મેસેજ જશે:",
    send: "WhatsApp પર ઓર્ડર મોકલો",
    showQr: "UPI QR બતાવો (ડેમો)",
    qrNote: "ડેમો QR: આ સાચો પેમેન્ટ કોડ નથી. સાચી દુકાનની websiteમાં અહીં દુકાનનો પોતાનો UPI QR હોય છે અને પૈસા સીધા દુકાનને મળે છે.",
    needName: "કૃપા કરીને તમારું નામ લખો.",
    footer: "નમૂનાનો વિસ્તાર, ભાવનગર · કાલ્પનિક નામ અને ભાવ સાથેની ડેમો દુકાન",
    madeBy: "Website:",
    msg: {
      hi: `નમસ્તે ${site.demoShop.nameGu}! (ડેમો websiteથી નમૂનાનો ઓર્ડર)`,
      name: "નામ",
      pickup: "લેવા આવીશ",
      total: "કુલ",
      payment: "પેમેન્ટ",
    },
  },
};

const rupees = (n: number) => `₹${n.toLocaleString("en-IN")}`;
const weightLabel = (g: number, lang: Lang) =>
  g >= 1000 ? (lang === "gu" ? `${g / 1000} કિલો` : `${g / 1000} kg`) : lang === "gu" ? `${g} ગ્રામ` : `${g} g`;

type Line = { product: Product; grams?: number; qty: number };
const lineKey = (id: string, grams?: number) => (grams ? `${id}|${grams}` : id);
const linePrice = (l: Line) => (l.grams ? Math.round((l.product.price * l.grams) / 1000) : l.product.price) * l.qty;

function ProductCard({ p, lang, count, onAdd }: { p: Product; lang: Lang; count: number; onAdd: (grams: number | undefined, qty: number) => void }) {
  const t = T[lang];
  const [grams, setGrams] = useState(500);
  const [qty, setQty] = useState(1);
  const unit = p.unit === "kg" ? t.perKg : p.unit === "pc" ? t.perPc : t.perBox;
  const id = `w-${p.id}`;
  return (
    <li className="flex flex-col overflow-hidden rounded-xl border border-line bg-white">
      <div className="aspect-[2/1] overflow-hidden">
        <ProductArt art={p.art} />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-lg leading-snug font-semibold">{p.name[lang]}</h3>
        {p.note && <p className="text-sm text-muted">{p.note[lang]}</p>}
        <p className="mt-1 text-lg font-bold text-maroon">
          {rupees(p.price)} <span className="text-sm font-medium text-muted">{unit}</span>
        </p>
        <div className="mt-auto flex flex-wrap items-end gap-2 pt-3">
          {p.unit === "kg" ? (
            <div className="min-w-0 flex-1">
              <label htmlFor={id} className="block text-xs font-semibold text-muted">
                {t.weight}
              </label>
              <select
                id={id}
                value={grams}
                onChange={(e) => setGrams(Number(e.target.value))}
                className="mt-1 h-11 w-full rounded-lg border border-line bg-cream px-2 text-base"
              >
                {weights.map((g) => (
                  <option key={g} value={g}>
                    {weightLabel(g, lang)} · {rupees(Math.round((p.price * g) / 1000))}
                  </option>
                ))}
              </select>
            </div>
          ) : (
            <div className="flex-1">
              <span className="block text-xs font-semibold text-muted">{t.qty}</span>
              <div className="mt-1 flex h-11 items-center rounded-lg border border-line bg-cream">
                <button type="button" className="h-full w-11 text-xl" aria-label={`${t.less}: ${p.name[lang]}`} onClick={() => setQty((q) => Math.max(1, q - 1))}>
                  −
                </button>
                <span className="flex-1 text-center font-semibold" aria-live="polite">{qty}</span>
                <button type="button" className="h-full w-11 text-xl" aria-label={`${t.more}: ${p.name[lang]}`} onClick={() => setQty((q) => q + 1)}>
                  +
                </button>
              </div>
            </div>
          )}
          <button
            type="button"
            onClick={() => onAdd(p.unit === "kg" ? grams : undefined, p.unit === "kg" ? 1 : qty)}
            className="h-11 rounded-lg bg-maroon px-5 font-semibold text-white hover:bg-maroon-dark"
          >
            {t.add}
          </button>
        </div>
        {count > 0 && (
          <p className="mt-2 flex items-center gap-1 text-sm font-semibold text-wa">
            <TickIcon className="h-4 w-4" /> {count} {t.inOrder}
          </p>
        )}
      </div>
    </li>
  );
}

export function DemoShop() {
  // Opens in Gujarati when linked with ?lang=gu (from the Gujarati pages); the toggle wins after that.
  const urlLang = useSyncExternalStore(
    () => () => {},
    (): Lang => (new URLSearchParams(window.location.search).get("lang") === "gu" ? "gu" : "en"),
    (): Lang => "en",
  );
  const [chosen, setLang] = useState<Lang | null>(null);
  const lang = chosen ?? urlLang;
  const home = urlLang === "gu" ? "/gu/" : "/";
  const t = T[lang];
  const [tab, setTab] = useState<"all" | Category>("all");
  const [cart, setCart] = useState<Record<string, Line>>({});
  const [day, setDay] = useState<"today" | "tomorrow">("today");
  const [time, setTime] = useState("6:30 PM");
  const [name, setName] = useState("");
  const [nameError, setNameError] = useState(false);
  const [pay, setPay] = useState<"upi" | "counter">("upi");
  const [showQr, setShowQr] = useState(false);

  const lines = Object.values(cart);
  const total = lines.reduce((s, l) => s + linePrice(l), 0);
  const count = lines.reduce((s, l) => s + l.qty, 0);
  const shown = tab === "all" ? products : products.filter((p) => p.category === tab);

  const add = (p: Product, grams: number | undefined, qty: number) =>
    setCart((c) => {
      const k = lineKey(p.id, grams);
      return { ...c, [k]: { product: p, grams, qty: (c[k]?.qty ?? 0) + qty } };
    });
  const remove = (k: string) =>
    setCart((c) => {
      const n = { ...c };
      delete n[k];
      return n;
    });

  const message = (() => {
    const m = t.msg;
    const items = lines.map((l) => {
      const what = l.grams ? weightLabel(l.grams, lang) : `× ${l.qty}`;
      const times = l.grams && l.qty > 1 ? ` × ${l.qty}` : "";
      return `• ${l.product.name[lang]} ${what}${times} = ${rupees(linePrice(l))}`;
    });
    return [
      m.hi,
      "",
      `${m.name}: ${name.trim() || "…"}`,
      `${m.pickup}: ${day === "today" ? t.today : t.tomorrow}, ${time}`,
      "",
      ...items,
      "",
      `${m.total}: ${rupees(total)}`,
      `${m.payment}: ${pay === "upi" ? t.payUpi : t.payCounter}`,
    ].join("\n");
  })();

  const send = () => {
    if (!name.trim()) {
      setNameError(true);
      document.getElementById("order-name")?.focus();
      return;
    }
    window.open(whatsappLink(message), "_blank", "noopener");
  };

  return (
    <div lang={lang} className={`${lang === "gu" ? "font-gu" : ""} ${count > 0 ? "pb-20" : ""}`}>
      {/* Sample label: always visible */}
      <div className="bg-gold px-4 py-2 text-center text-sm font-semibold text-[#2b1d08]">
        {t.sample}{" "}
        <Link href={`${home}demo/`} target="_top" className="underline underline-offset-2">
          {t.back}
        </Link>
      </div>

      <header className="sticky top-0 z-30 border-b border-line bg-cream/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-gold font-serif text-xl font-bold text-maroon-dark">R</span>
            <span className="min-w-0">
              <span className="block font-serif text-base leading-tight font-bold text-maroon sm:text-xl">
                {lang === "gu" ? site.demoShop.nameGu : site.demoShop.name}
              </span>
              <span className="block truncate text-xs text-muted sm:text-sm">{t.hours}</span>
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <div className="flex rounded-lg border border-line text-sm" role="group" aria-label="Language / ભાષા">
              <button type="button" aria-pressed={lang === "en"} onClick={() => setLang("en")} className={`h-10 rounded-l-lg px-3 font-sans ${lang === "en" ? "bg-maroon text-white" : ""}`}>
                EN
              </button>
              <button type="button" lang="gu" aria-pressed={lang === "gu"} onClick={() => setLang("gu")} className={`font-gu h-10 rounded-r-lg px-3 ${lang === "gu" ? "bg-maroon text-white" : ""}`}>
                ગુજ
              </button>
            </div>
            <a href={phoneLink()} className="hidden h-10 items-center gap-2 rounded-lg bg-wa px-4 font-semibold text-white sm:flex">
              <PhoneIcon className="h-4 w-4" /> {t.call}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="bg-[radial-gradient(circle_at_80%_40%,#9b4a33,#5a1d22_45%,#2c0d12)] text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 md:py-14">
          <h1 className="max-w-2xl text-4xl leading-tight font-bold md:text-5xl">
            {t.heroA} <span className="text-gold">{t.heroB}</span>
          </h1>
          <p className="mt-4 max-w-xl text-lg text-white/85">{t.heroText}</p>
          <ol className="mt-7 grid grid-cols-2 gap-3 md:grid-cols-4">
            {t.steps.map((s, i) => (
              <li key={s} className="rounded-xl border border-white/15 bg-white/10 p-3 text-[15px] leading-snug">
                <span className="mb-2 grid h-7 w-7 place-items-center rounded-full bg-gold text-sm font-bold text-maroon-dark">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Menu */}
      <section className="mx-auto max-w-6xl px-4 py-8" aria-labelledby="menu-title">
        <h2 id="menu-title" className="font-serif text-3xl font-bold">{t.menuTitle}</h2>
        <div className="mt-4 flex gap-2 overflow-x-auto pb-1" role="group" aria-label={t.menuTitle}>
          {(["all", "sweets", "farsan", "gifts"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={tab === k}
              onClick={() => setTab(k)}
              className={`h-11 shrink-0 rounded-full border px-5 font-semibold ${tab === k ? "border-maroon bg-maroon text-white" : "border-line bg-white"}`}
            >
              {t.tabs[k]}
            </button>
          ))}
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => (
            <ProductCard
              key={p.id}
              p={p}
              lang={lang}
              count={lines.filter((l) => l.product.id === p.id).reduce((s, l) => s + l.qty, 0)}
              onAdd={(g, q) => add(p, g, q)}
            />
          ))}
        </ul>
      </section>

      {/* Order */}
      <section id="order" className="scroll-mt-20 border-t border-line bg-sand" aria-labelledby="order-title">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 lg:grid-cols-2">
          <div>
            <h2 id="order-title" className="font-serif text-3xl font-bold">{t.orderTitle}</h2>
            {lines.length === 0 ? (
              <p className="mt-4 text-muted">{t.empty}</p>
            ) : (
              <>
                <ul className="mt-4 divide-y divide-line rounded-xl border border-line bg-white">
                  {Object.entries(cart).map(([k, l]) => (
                    <li key={k} className="flex items-center justify-between gap-3 p-3">
                      <span>
                        <span className="block font-semibold">{l.product.name[lang]}</span>
                        <span className="text-sm text-muted">
                          {l.grams ? weightLabel(l.grams, lang) : ""}
                          {l.grams ? (l.qty > 1 ? ` × ${l.qty}` : "") : `${l.qty} × ${rupees(l.product.price)}`}
                        </span>
                      </span>
                      <span className="flex items-center gap-3">
                        <span className="font-semibold">{rupees(linePrice(l))}</span>
                        <button type="button" onClick={() => remove(k)} className="h-10 rounded-lg px-2 text-sm text-maroon underline">
                          {t.remove}
                        </button>
                      </span>
                    </li>
                  ))}
                  <li className="flex justify-between p-3 text-lg font-bold">
                    <span>{t.total}</span>
                    <span>{rupees(total)}</span>
                  </li>
                </ul>

                <div className="mt-6 grid gap-4">
                  <fieldset>
                    <legend className="font-semibold">{t.pickupDay}</legend>
                    <div className="mt-2 flex gap-2">
                      {(["today", "tomorrow"] as const).map((d) => (
                        <label key={d} className={`flex h-11 cursor-pointer items-center rounded-lg border px-4 ${day === d ? "border-maroon bg-white font-semibold text-maroon" : "border-line bg-white/60"}`}>
                          <input type="radio" name="day" value={d} checked={day === d} onChange={() => setDay(d)} className="sr-only" />
                          {d === "today" ? t.today : t.tomorrow}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                  <div>
                    <label htmlFor="order-time" className="font-semibold">{t.pickupTime}</label>
                    <select id="order-time" value={time} onChange={(e) => setTime(e.target.value)} className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 text-base">
                      {pickupSlots.map((s) => (
                        <option key={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="order-name" className="font-semibold">{t.name}</label>
                    <input
                      id="order-name"
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        setNameError(false);
                      }}
                      placeholder={t.namePh}
                      autoComplete="name"
                      aria-invalid={nameError}
                      aria-describedby={nameError ? "name-error" : undefined}
                      className="mt-2 h-11 w-full rounded-lg border border-line bg-white px-3 text-base aria-[invalid=true]:border-red-700"
                    />
                    {nameError && (
                      <p id="name-error" className="mt-1 text-sm font-semibold text-red-800">{t.needName}</p>
                    )}
                  </div>
                  <fieldset>
                    <legend className="font-semibold">{t.pay}</legend>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {(["upi", "counter"] as const).map((v) => (
                        <label key={v} className={`flex h-11 cursor-pointer items-center rounded-lg border px-4 ${pay === v ? "border-maroon bg-white font-semibold text-maroon" : "border-line bg-white/60"}`}>
                          <input type="radio" name="pay" value={v} checked={pay === v} onChange={() => setPay(v)} className="sr-only" />
                          {v === "upi" ? t.payUpi : t.payCounter}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>
              </>
            )}
          </div>

          {lines.length > 0 && (
            <div>
              <p className="font-semibold">{t.preview}</p>
              <pre className="mt-2 rounded-xl rounded-tl-sm bg-[#dcf8c6] p-4 font-sans text-[15px] leading-relaxed whitespace-pre-wrap">{message}</pre>
              <button type="button" onClick={send} className="mt-4 flex h-13 w-full items-center justify-center gap-2 rounded-xl bg-wa px-5 text-lg font-semibold text-white hover:brightness-110">
                <WhatsappIcon className="h-6 w-6" /> {t.send}
              </button>
              {pay === "upi" && (
                <div className="mt-3">
                  <button
                    type="button"
                    aria-expanded={showQr}
                    aria-controls="demo-qr"
                    onClick={() => setShowQr((v) => !v)}
                    className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-line bg-white font-semibold"
                  >
                    <QrIcon className="h-5 w-5" /> {t.showQr}
                  </button>
                  {showQr && (
                    <div id="demo-qr" className="mt-3 flex items-center gap-4 rounded-xl border border-line bg-white p-4">
                      <DemoQr />
                      <div>
                        <p className="text-2xl font-bold">{rupees(total)}</p>
                        <p className="mt-1 text-sm text-muted">{t.qrNote}</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </section>

      <footer className="bg-maroon-dark px-4 py-8 text-center text-sm text-white/75">
        <p>{t.footer}</p>
        <p className="mt-2">
          {t.madeBy}{" "}
          <Link href={home} target="_top" className="font-semibold text-gold underline-offset-2 hover:underline">
            {site.name}
          </Link>
        </p>
      </footer>

      {/* Sticky order bar */}
      {count > 0 && (
        <a
          href="#order"
          className="fixed inset-x-3 bottom-3 z-30 mx-auto flex max-w-xl items-center justify-between rounded-xl bg-maroon px-5 py-3 text-white shadow-[0_18px_40px_-12px_rgb(0_0_0/0.5)]"
        >
          <span className="font-semibold">{t.cartBar(count, rupees(total))}</span>
          <span className="flex items-center gap-1 font-semibold text-gold">
            {t.viewOrder} <ArrowIcon className="h-5 w-5" />
          </span>
        </a>
      )}
    </div>
  );
}

/** A drawn, NOT scannable, QR-like pattern with "DEMO" across it. */
function DemoQr() {
  const cells = Array.from({ length: 81 }, (_, i) => ((i * i * 31 + i * 17 + 7) % 11 < 5 ? 1 : 0));
  return (
    <div className="relative h-28 w-28 shrink-0" aria-hidden>
      <svg viewBox="0 0 9 9" className="h-full w-full opacity-40" shapeRendering="crispEdges">
        {cells.map((c, i) => (c ? <rect key={i} x={i % 9} y={Math.floor(i / 9)} width="1" height="1" fill="#231b17" /> : null))}
        {[[0, 0], [6, 0], [0, 6]].map(([x, y]) => (
          <rect key={`${x}${y}`} x={x + 0.25} y={y + 0.25} width="2.5" height="2.5" fill="none" stroke="#231b17" strokeWidth="0.5" />
        ))}
      </svg>
      <span className="absolute inset-0 grid place-items-center">
        <span className="-rotate-12 rounded bg-maroon px-2 py-0.5 text-sm font-bold text-white">DEMO</span>
      </span>
    </div>
  );
}
