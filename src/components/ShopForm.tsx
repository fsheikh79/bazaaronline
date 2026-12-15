"use client";

import { useState } from "react";
import { packages, rupees } from "@/config/site";
import { getDict, tr, type Lang } from "@/i18n";
import { whatsappLink } from "@/lib/contact";
import { WhatsappIcon } from "./icons";


type Fields = { shop: string; owner: string; phone: string; area: string; type: string; pkg: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

/** 10-digit Indian mobile number, with or without +91 / 0 in front. */
function cleanPhone(v: string) {
  const d = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const inputCls =
  "mt-2 h-12 w-full rounded-lg border border-line bg-white px-3 text-base text-ink aria-[invalid=true]:border-red-700";

export function ShopForm({ lang }: { lang: Lang }) {
  const t = getDict(lang).form;
  const packageChoices = [...packages.map((p) => `${p.name[lang]} (${rupees(p.price)})`), t.notSure];
  const [f, setF] = useState<Fields>({ shop: "", owner: "", phone: "", area: "", type: "", pkg: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((v) => ({ ...v, [k]: e.target.value }));
    setErrors((v) => ({ ...v, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!f.shop.trim()) err.shop = t.errShop;
    if (!f.owner.trim()) err.owner = t.errOwner;
    if (!cleanPhone(f.phone)) err.phone = t.errPhone;
    if (!f.type) err.type = t.errType;
    setErrors(err);
    const first = (["shop", "owner", "phone", "type"] as const).find((k) => err[k]);
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = [
      tr(lang, t.wa.hi),
      "",
      `${t.wa.shop}: ${f.shop.trim()}`,
      `${t.wa.owner}: ${f.owner.trim()}`,
      `${t.wa.phone}: ${cleanPhone(f.phone)}`,
      f.area.trim() ? `${t.wa.area}: ${f.area.trim()}` : null,
      `${t.wa.type}: ${f.type}`,
      f.pkg ? `${t.wa.pkg}: ${f.pkg}` : null,
      f.message.trim() ? `${t.wa.message}: ${f.message.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
  };

  const field = (k: keyof Fields, label: string, el: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={`f-${k}`} className="font-semibold">
        {label} {optional && <span className="font-normal text-muted">{t.optional}</span>}
      </label>
      {el}
      {errors[k] && (
        <p id={`e-${k}`} className="mt-1 text-sm font-semibold text-red-800">
          {errors[k]}
        </p>
      )}
    </div>
  );
  const a11y = (k: keyof Fields) => ({
    id: `f-${k}`,
    "aria-invalid": !!errors[k],
    "aria-describedby": errors[k] ? `e-${k}` : undefined,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {field("shop", t.shop, <input {...a11y("shop")} value={f.shop} onChange={set("shop")} className={inputCls} />)}
      {field("owner", t.owner, <input {...a11y("owner")} value={f.owner} onChange={set("owner")} autoComplete="name" className={inputCls} />)}
      {field(
        "phone",
        t.phone,
        <input {...a11y("phone")} value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputCls} />,
      )}
      {field("area", t.area, <input {...a11y("area")} value={f.area} onChange={set("area")} className={inputCls} />, true)}
      {field(
        "type",
        t.type,
        <select {...a11y("type")} value={f.type} onChange={set("type")} className={inputCls}>
          <option value="">{t.choose}</option>
          {t.shopTypes.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>,
      )}
      {field(
        "pkg",
        t.pkg,
        <select {...a11y("pkg")} value={f.pkg} onChange={set("pkg")} className={inputCls}>
          <option value="">{t.choose}</option>
          {packageChoices.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>,
        true,
      )}
      <div className="sm:col-span-2">
        {field(
          "message",
          t.message,
          <textarea
            {...a11y("message")}
            value={f.message}
            onChange={set("message")}
            rows={4}
            placeholder={t.messagePh}
            className={`${inputCls} h-auto py-3`}
          />,
          true,
        )}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn w-full bg-wa text-white hover:brightness-110">
          <WhatsappIcon className="h-5 w-5" /> {t.send}
        </button>
        <p className="mt-2 text-center text-sm text-muted">
          {t.sendNote}
        </p>
      </div>
    </form>
  );
}
