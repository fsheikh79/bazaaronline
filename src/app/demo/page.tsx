import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "Live demo" };

export default function Page() {
  return <ComingNext title="Live demo" text="Try the sample shop website just like your customers would." />;
}
