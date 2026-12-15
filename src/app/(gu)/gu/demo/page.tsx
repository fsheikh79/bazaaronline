import { DemoPage, demoMeta } from "@/views/DemoPage";

export const metadata = demoMeta("gu");

export default async function Page() {
  return <DemoPage lang="gu" />;
}
