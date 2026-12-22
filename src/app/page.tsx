import type { Metadata } from "next";
import { siteConfig } from "@/config/site.config";
import { getPopularConverters } from "@/lib/converters/registry";
import { HomeDirectory } from "@/components/home/HomeDirectory";
import { WhyChooseSection } from "@/components/home/WhyChooseSection";
import { AdBanner } from "@/components/ads/AdBanner";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: siteConfig.homepageTitle,
  description: siteConfig.description,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  const baseUrl = siteConfig.url.replace(/\/+$/, "");
  const popular = getPopularConverters();

  const itemListLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Popular Online Unit Converters on ToolVedika",
    itemListElement: popular.map((tool, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: tool.name,
      url: `${baseUrl}/${tool.slug}/`,
    })),
  };

  return (
    <>
      <JsonLd data={itemListLd} />
      <HomeDirectory />
      <WhyChooseSection />
      <div className="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
        <AdBanner placement="footerAbove" variant="horizontal" />
      </div>
    </>
  );
}
