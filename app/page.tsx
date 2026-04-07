import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/home/HeroSection";
import { AboutPreview } from "@/components/sections/home/AboutPreview";
import { ServicesOverview } from "@/components/sections/home/ServicesOverview";
import { WhyChooseUs } from "@/components/sections/home/WhyChooseUs";
import { Testimonials } from "@/components/sections/home/Testimonials";
import { BlogPreview } from "@/components/sections/home/BlogPreview";
import { CTABanner } from "@/components/sections/home/CTABanner";

export const metadata: Metadata = {
  title: "Dr. Asutosh Rout | T.B. Chest & Asthma Specialist | Cuttack",
  description: "Expert pulmonary care by Dr. Asutosh Rout — MBBS, MD. Specialising in TB, Asthma, COPD, Pneumonia & Bronchiectasis at Sai Shree Health Care, Cuttack.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesOverview />
      <WhyChooseUs />
      <Testimonials />
      <BlogPreview />
      <CTABanner />
    </>
  );
}
