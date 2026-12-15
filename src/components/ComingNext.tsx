import Link from "next/link";
import { defaultWhatsappText } from "@/config/site";
import { whatsappLink } from "@/lib/contact";
import { ArrowIcon } from "./icons";

/** Temporary page body, until the real page is built in its own step. */
export function ComingNext({ title, text }: { title: string; text: string }) {
  return (
    <section className="container-site py-20 md:py-28">
      <h1 className="font-serif text-4xl font-bold tracking-tight md:text-5xl">{title}</h1>
      <p className="mt-4 max-w-xl text-lg text-muted">{text}</p>
      <p className="mt-2 text-muted">This page is being built. Meanwhile, message us and we will show you the demo on your phone.</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={whatsappLink(defaultWhatsappText)} target="_blank" rel="noopener" className="btn btn-gold">
          Message us on WhatsApp <ArrowIcon />
        </a>
        <Link href="/" className="btn btn-outline">Back to home</Link>
      </div>
    </section>
  );
}
