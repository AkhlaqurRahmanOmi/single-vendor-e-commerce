import Hero from "@/components/shop/sections/landing/hero";
import BestSellers from "@/components/shop/sections/landing/best-sellers";
import PremiumWines from "@/components/shop/sections/landing/premium-wines";
import WineLounge from "@/components/shop/sections/landing/wine-lounge";
import UpcomingEvents from "@/components/shop/sections/landing/upcoming-events";
import BeersSpirits from "@/components/shop/sections/landing/beers-spirits";
import OurStory from "@/components/shop/sections/landing/our-story";
import Testimonial from "@/components/shop/sections/landing/testimonial";
import CtaMap from "@/components/shop/sections/landing/cta-map";

export default function Home() {
  return (
    <main>
      <Hero />
      <BestSellers />
      <PremiumWines />
      <WineLounge />
      <UpcomingEvents />
      <BeersSpirits />
      <OurStory />
      <Testimonial />
      <CtaMap />
    </main>
  );
}
