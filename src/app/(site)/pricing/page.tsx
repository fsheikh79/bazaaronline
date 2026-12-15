import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Pricing" };

export default function Page() {
  return <ComingNext title="Pricing" text="Simple, fixed prices for your shop website, with no commission on orders." />;
}
