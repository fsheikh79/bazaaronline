"use client";

import { useState } from "react";
import { packages, rupees, site } from "@/config/site";
import { whatsappLink } from "@/lib/contact";
import { WhatsappIcon } from "./icons";

const shopTypes = ["Sweets and farsan", "Farsan and namkeen", "Snack counter", "Bakery or cakes", "Dairy", "Dry fruits", "Other"];
const packageChoices = [...packages.map((p) => `${p.name} (${rupees(p.price)})`), "Not sure yet"];

type Fields = { shop: string; owner: string; phone: string; area: string; type: string; pkg: string; message: string };
type Errors = Partial<Record<keyof Fields, string>>;

/** 10-digit Indian mobile number, with or without +91 / 0 in front. */
function cleanPhone(v: string) {
  const d = v.replace(/\D/g, "").replace(/^(91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const inputCls =
  "mt-2 h-12 w-full rounded-lg border border-line bg-white px-3 text-base text-ink aria-[invalid=true]:border-red-700";

export function ShopForm() {
  const [f, setF] = useState<Fields>({ shop: "", owner: "", phone: "", area: "", type: "", pkg: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setF((v) => ({ ...v, [k]: e.target.value }));
    setErrors((v) => ({ ...v, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const err: Errors = {};
    if (!f.shop.trim()) err.shop = "Please write your shop's name.";
    if (!f.owner.trim()) err.owner = "Please write your name.";
    if (!cleanPhone(f.phone)) err.phone = "Please write a 10-digit mobile number, like 98765 43210.";
    if (!f.type) err.type = "Please choose the type of shop.";
    setErrors(err);
    const first = (["shop", "owner", "phone", "type"] as const).find((k) => err[k]);
    if (first) {
      document.getElementById(`f-${first}`)?.focus();
      return;
    }
    const text = [
      `Hi ${site.name}, I want a website for my shop.`,
      "",
      `Shop: ${f.shop.trim()}`,
      `Owner: ${f.owner.trim()}`,
      `Phone: ${cleanPhone(f.phone)}`,
      f.area.trim() ? `Area: ${f.area.trim()}` : null,
      `Type of shop: ${f.type}`,
      f.pkg ? `Package: ${f.pkg}` : null,
      f.message.trim() ? `Message: ${f.message.trim()}` : null,
    ]
      .filter((l) => l !== null)
      .join("\n");
    window.open(whatsappLink(text), "_blank", "noopener");
  };

  const field = (k: keyof Fields, label: string, el: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={`f-${k}`} className="font-semibold">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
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
      {field("shop", "Shop name", <input {...a11y("shop")} value={f.shop} onChange={set("shop")} className={inputCls} />)}
      {field("owner", "Your name", <input {...a11y("owner")} value={f.owner} onChange={set("owner")} autoComplete="name" className={inputCls} />)}
      {field(
        "phone",
        "Mobile number",
        <input {...a11y("phone")} value={f.phone} onChange={set("phone")} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" className={inputCls} />,
      )}
      {field("area", "Area in the city", <input {...a11y("area")} value={f.area} onChange={set("area")} className={inputCls} />, true)}
      {field(
        "type",
        "Type of shop",
        <select {...a11y("type")} value={f.type} onChange={set("type")} className={inputCls}>
          <option value="">Choose one</option>
          {shopTypes.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>,
      )}
      {field(
        "pkg",
        "Package",
        <select {...a11y("pkg")} value={f.pkg} onChange={set("pkg")} className={inputCls}>
          <option value="">Choose one</option>
          {packageChoices.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>,
        true,
      )}
      <div className="sm:col-span-2">
        {field(
          "message",
          "Anything else?",
          <textarea
            {...a11y("message")}
            value={f.message}
            onChange={set("message")}
            rows={4}
            placeholder="For example: about how many products you sell, or a good time to call."
            className={`${inputCls} h-auto py-3`}
          />,
          true,
        )}
      </div>
      <div className="sm:col-span-2">
        <button type="submit" className="btn w-full bg-wa text-white hover:brightness-110">
          <WhatsappIcon className="h-5 w-5" /> Send on WhatsApp
        </button>
        <p className="mt-2 text-center text-sm text-muted">
          This opens WhatsApp with your details written in. Nothing is sent until you press send there.
        </p>
      </div>
    </form>
  );
}
