import { PricingPage, pricingMeta } from "@/views/PricingPage";

export const metadata = pricingMeta("en");

export default function Page() {
  return <PricingPage lang="en" />;
}
