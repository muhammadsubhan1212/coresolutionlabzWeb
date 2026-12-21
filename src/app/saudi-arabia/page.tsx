import { notFound } from "next/navigation";
import { MarketPageView } from "@/components/seo/MarketPageView";
import { getMarketPage } from "@/lib/markets";
import { pageMetadata } from "@/lib/seo";

const page = getMarketPage("saudi-arabia");

export const metadata = page
  ? pageMetadata({ title: page.seoTitle, description: page.metaDescription, path: "/saudi-arabia" })
  : {};

export default function Page() {
  if (!page) notFound();
  return <MarketPageView page={page} />;
}
