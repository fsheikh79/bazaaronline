import { DemoPage, demoMeta } from "@/views/DemoPage";

export const metadata = demoMeta("en");

export default async function Page() {
  return <DemoPage lang="en" />;
}
