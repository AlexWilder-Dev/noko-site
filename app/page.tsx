import { Hero } from "@/components/sections/Hero";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { HappyHourBanner } from "@/components/sections/HappyHourBanner";
import { Philosophy } from "@/components/sections/Philosophy";
import { LocationsPreview } from "@/components/sections/LocationsPreview";
import { InstagramGrid } from "@/components/sections/InstagramGrid";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedDishes />
      <HappyHourBanner />
      <Philosophy />
      <LocationsPreview />
      <InstagramGrid />
    </>
  );
}
