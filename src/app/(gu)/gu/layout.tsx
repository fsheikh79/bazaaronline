import type { Viewport } from "next";
import { SiteShell } from "@/components/SiteShell";
import { layoutMeta } from "@/i18n/layoutMeta";
import "../../globals.css";

export const metadata = layoutMeta("gu");
export const viewport: Viewport = { themeColor: "#4c0f1c" };

export default function GujaratiLayout({ children }: { children: React.ReactNode }) {
  return <SiteShell lang="gu">{children}</SiteShell>;
}
