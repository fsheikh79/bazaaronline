import type { Metadata } from "next";
import { ComingNext } from "@/components/ComingNext";

export const metadata: Metadata = { title: "About us" };

export default function Page() {
  return <ComingNext title="About us" text="Who we are and how we make websites for shops in Bhavnagar." />;
}
