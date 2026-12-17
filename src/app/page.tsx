import Hero from "@/components/home/Hero";
import TrustAndPositioning from "@/components/home/TrustAndPositioning";
import SolutionsSection from "@/components/home/SolutionsSection";
import FlagshipProduct from "@/components/home/FlagshipProduct";
import IndustriesSection from "@/components/home/IndustriesSection";
import HowWeWork from "@/components/home/HowWeWork";
import WhyXpernex from "@/components/home/WhyXpernex";
import HomeCTA from "@/components/home/HomeCTA";

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden">
      <Hero />
      <TrustAndPositioning />
      <SolutionsSection />
      <FlagshipProduct />
      <IndustriesSection />
      <HowWeWork />
      <WhyXpernex />
      <HomeCTA />
    </div>
  );
}
