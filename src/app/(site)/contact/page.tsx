import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Contact" };

export default function Page() {
  return <ComingNext title="Contact" text="Call, WhatsApp or email us about a website for your shop." />;
}
