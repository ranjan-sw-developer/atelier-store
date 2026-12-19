import { CollectionTiles } from "@/components/home/collection-tiles";
import { EditorialSplit } from "@/components/home/editorial-split";
import { FeatureBanner } from "@/components/home/feature-banner";
import { Hero } from "@/components/home/hero";
import { IntroStatement } from "@/components/home/intro-statement";
import { NewArrivals } from "@/components/home/new-arrivals";
import { ServicesStrip } from "@/components/home/services-strip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroStatement />
      <CollectionTiles />
      <NewArrivals />
      <EditorialSplit />
      <FeatureBanner />
      <ServicesStrip />
    </>
  );
}
