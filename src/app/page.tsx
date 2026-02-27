import HeroSection from "@/components/home/HeroSection";
import FeaturedCollections from "@/components/home/FeaturedCollections";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import InspirationPreview from "@/components/home/InspirationPreview";
import CTABanner from "@/components/home/CTABanner";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <WhyChooseUs />
      <InspirationPreview />
      <CTABanner />
    </>
  );
}
